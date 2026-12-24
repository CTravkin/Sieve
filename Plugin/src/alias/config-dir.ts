// SPDX-License-Identifier: MPL-2.0
/** The active vault's configDir is never a default for a different vault. */
export function aliasConfigDir(isCurrent:boolean,current:string,otherOverride?:string|null):string {
  const directory=isCurrent?current:otherOverride||'.obsidian';
  if(typeof directory!=='string' || !directory || /^(?:[a-z]:|[\\/])/i.test(directory) ||
    directory.split(/[\\/]/).some(part=>!part || part==='.' || part==='..'))throw Error('Alias config unavailable');
  return directory;
}
