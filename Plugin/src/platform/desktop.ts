// SPDX-License-Identifier: MPL-2.0
import type {PrivateAdapter} from './contracts.ts';
import {copyBinary,method} from './contracts.ts';
import type {AliasProvider,AliasSnapshot,VaultLabel} from '../alias/contracts.ts';
import {sameVaults} from '../alias/vault-labels.ts';
import {aliasConfigDir} from '../alias/config-dir.ts';
export function desktopIncludeReader(adapter:PrivateAdapter):(path:string)=>Promise<Uint8Array> {
  return async path=>{
    const provider=adapter.fsPromises;
    if(!provider || typeof provider.readFile!=='function')throw Error('Include read unavailable');
    try{const full=method(adapter,'getFullRealPath').call(adapter,path);return copyBinary(await method(provider,'readFile').call(provider,full));}
    catch{throw Error('Include read failed');}
  };
}

/** Native desktop modules are resolved only inside this lazy desktop provider. */
export function desktopAliasProvider(adapter:PrivateAdapter,appId:string|undefined,configDir:string):AliasProvider {
  type DesktopIpc={sendSync:(channel:'vault-list')=>unknown};
  type NativePath={basename:(value:string)=>string;join:(...parts:string[])=>string};
  type DesktopHost={require?:(name:string)=>unknown;electron?:{ipcRenderer?:DesktopIpc};localStorage?:Storage};
  const host=typeof window==='object'?window as unknown as DesktopHost:undefined;
  function registry():readonly VaultLabel[]|undefined {
    try {
      const ipc=host?.electron?.ipcRenderer??(host?.require?.('electron') as {ipcRenderer?:DesktopIpc}|undefined)?.ipcRenderer;
      const path=host?.require?.('path') as Partial<NativePath>|undefined;if(typeof ipc?.sendSync!=='function' || typeof path?.basename!=='function' || typeof appId!=='string')return;
      if(typeof adapter.getBasePath!=='function')return;
      const current:unknown=adapter.getBasePath();
      if(typeof current!=='string' || !current)return;
      const entries=ipc.sendSync('vault-list') as Record<string,{path?:unknown}>;
      if(!entries || typeof entries!=='object' || !Object.prototype.hasOwnProperty.call(entries,appId) || entries[appId]?.path!==current)return;
      const result:VaultLabel[]=[];
      for(const id of Object.keys(entries)){const entry=entries[id];if(!/^[a-f0-9]{16}$/i.test(id) || !entry || typeof entry.path!=='string' || !entry.path)return;result.push({id,path:entry.path,name:path.basename(entry.path),isCurrentVault:entry.path===current});}
      return result;
    }catch{return;}
  }
  function snapshot():AliasSnapshot|undefined {
    const vaults=registry();if(!vaults)return;
    const byId=new Map(vaults.map(vault=>[vault.id!,vault]));const byPath=new Map<string,VaultLabel|undefined>();
    for(const vault of vaults)byPath.set(vault.path,byPath.has(vault.path)?undefined:vault);
    return {vaults,validate(){return sameVaults(registry(),vaults);},async read(vault){
      const entry=vault.id?byId.get(vault.id):byPath.get(vault.path);
      if(!entry || entry.path!==vault.path || !adapter.fsPromises || typeof adapter.fsPromises.readFile!=='function')throw Error('Alias read unavailable');
      const override=entry.isCurrentVault?undefined:host?.localStorage?.getItem(entry.id+'-config');
      const directory=aliasConfigDir(entry.isCurrentVault,configDir,override);
      const path=host?.require?.('path') as Partial<NativePath>|undefined;if(typeof path?.join!=='function')throw Error('Alias read unavailable');
      return method(adapter.fsPromises,'readFile').call(adapter.fsPromises,path.join(entry.path,directory,'plugins','sieve','data.json'),'utf8');
    }};
  }
  return {list:registry,snapshot,async read(vault){const source=snapshot();if(!source)throw Error('Alias read unavailable');return source.read(vault);}};
}
