/* WAR TABLE Audio Manager */
(() => {
 const base="assets/sounds/";
 const fx={
 click:"ui_click.wav",hover:"ui_hover.wav",tab:"ui_tab_switch.wav",panelOpen:"ui_panel_open.wav",panelClose:"ui_panel_close.wav",error:"ui_error.wav",confirm:"ui_confirm.wav",tileSelect:"map_select_tile.wav",countrySelect:"map_select_country.wav",mapZoom:"map_zoom.wav",notification:"notification.wav",
 treaty:"diplomacy_treaty_signed.wav",alliance:"diplomacy_alliance.wav",warDeclared:"diplomacy_war_declared.wav",peaceDeal:"diplomacy_peace_deal.wav",historicalEvent:"event_historical.wav",crisis:"event_crisis.wav",focusComplete:"event_focus_complete.wav",
 infantryMove:"unit_infantry_move.wav",tankMove:"unit_tank_move.wav",trainMove:"unit_train_move.wav",rifle:"battle_rifle_burst.wav",artillery:"battle_artillery.wav",explosion:"battle_explosion.wav",machinegun:"battle_machinegun.wav",victory:"battle_victory.wav",retreat:"battle_retreat.wav",
 aircraft:"aircraft_flyby.wav",airRaid:"air_raid_alert.wav",shipHorn:"naval_ship_horn.wav",navalBattle:"naval_battle.wav",construction:"construction_complete.wav",factory:"factory_production.wav",resourceLow:"resource_low_alert.wav",researchStart:"research_started.wav",researchComplete:"research_completed.wav",lowSupply:"low_supply_alert.wav",enemyAttack:"enemy_attack_alert.wav"
 };
 const tracks={menu:"music_main_menu.wav",peace:"music_peacetime.wav",war:"music_wartime.wav",battle:"music_battle_tension.wav",victory:"music_victory.wav",defeat:"music_defeat.wav"};
 let sfxVol=.75,musicVol=.35,enabled=true,current=null;
 function play(name,volume=1){if(!enabled||!fx[name])return;const a=new Audio(base+fx[name]);a.volume=Math.max(0,Math.min(1,sfxVol*volume));a.play().catch(()=>{});}
 function playMusic(name){if(!enabled||!tracks[name])return;stopMusic();current=new Audio(base+tracks[name]);current.loop=true;current.volume=musicVol;current.play().catch(()=>{});}
 function stopMusic(){if(current){current.pause();current.currentTime=0;current=null;}}
 function setEnabled(v){enabled=!!v;if(!enabled)stopMusic();}
 function setSfxVolume(v){sfxVol=Math.max(0,Math.min(1,Number(v)||0));}
 function setMusicVolume(v){musicVol=Math.max(0,Math.min(1,Number(v)||0));if(current)current.volume=musicVol;}
 window.WarAudio={play,playMusic,stopMusic,setEnabled,setSfxVolume,setMusicVolume};
})();