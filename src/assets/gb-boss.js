(function(){
var A=[["Sweeping Blow","Deals 250% ATK DMG to all enemies. This damage ignores [Shield]."],
["Acid Sprayer","Deals 400% ATK DMG to one target, with a 100% chance to inflict [Stun] for 1 turn."],
["Earthquake","Deals 300% ATK DMG to all enemies and reduces their ATK by 30% for 2 turns."]];
var V=[
{t:"Boss 1–5",s:"20-turn fight. Ymir ramps up from turn 5 and wipes your team at the start of turn 20, so all your damage has to land before then.",k:A.concat([["Unknown Fear","Immune to SPD Down. After 5 turns, his DMG increases by 10% every turn. After 10 turns, his attacks ignore [Immortal]. After 15 turns, he acts 1 extra turn after killing any enemy. At the start of the 20th turn he kills all enemies."]])},
{t:"Boss 6",s:"Same 20-turn limit, but he ramps from turn 1 and shrinks the Max HP of your top damage dealer by 10% each turn (up to 50%). Keep that hero protected or healed.",k:A.concat([["Unknown Fear","Immune to SPD Down. After each of his turns, his DMG increases by 10% and the enemy who has dealt the most DMG loses 10% Max HP Cap (up to 50%). After 10 turns, his attacks ignore [Immortal]. After 15 turns, he acts 1 extra turn after killing any enemy. At the start of the 20th turn he kills all enemies."]])},
{t:"Boss 7",s:"About 10 of his turns: at 10 layers of Berserk Ancestor his next hit wipes your team. Every hero gets −10% DMG to Ymir; heroes who deal 2 types of DoT, or both Resonance DMG and an Attribute Debuff, earn +10% back.",k:[
["Sticky Strike","Deals 400% ATK DMG to one enemy and inflicts a [Stun] that can't be blocked for 1 turn."],
["Fist of Stone","Deals 250% ATK DMG to all enemies and marks the enemy who has dealt the most DMG. At the start of the marked target's turn, Ymir steals 5% of its Crit DMG and Mastery, plus 3% more for every 10% HP Ymir has lost. Below 75% HP he marks 2 targets; below 50% HP he also steals 20% Skill DMG from them."],
["Giant's Deterrence","On their turn, an enemy hero gains [Blessings of Nothingness] for dealing 2 types of DoT to Ymir, [Blessings of Resonance] for dealing Resonance DMG, or [Blessings of Soul] for inflicting an Attribute Debuff (a hero with Nothingness can't gain the other two). At the start of Ymir's turn all enemies get [Ancient Curse] (−10% DMG to Ymir). Heroes with Nothingness, or with both Resonance and Soul, gain [Ancient Blessing III] (+10% DMG to Ymir); Resonance only gives [Ancient Blessing II] (+6%); Soul only gives [Ancient Blessing I] (+4%)."],
["Unstoppable Pounce","Deals 300% ATK DMG to all enemies, ignoring [Shield]. Then removes Blessings of Nothingness, Resonance and Soul from all enemies."],
["Original Madness","Gains 1 layer of [Berserk Ancestor] each time he acts: +20% DMG dealt, +20% Basic Attack DMG, +20% Skill DMG, +10% ATK and +6% Piercing. After 3 turns his DMG ignores [DMG Immunity]; after 6 turns it ignores [Immortal]. At 10 layers, any DMG he deals slays all enemies."]]}];
var w=document.getElementById('gbmech');if(!w)return;
var b=w.querySelector('button'),p=w.querySelector('.gbmpop'),cur=0;
function esc(s){return s.replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]}).replace(/\[([^\]]+)\]/g,'<b>$1</b>')}
function draw(){var v=V[cur];p.innerHTML='<div class="gbmhd"><b>Boss Guide: Ymir</b><button type="button" class="gbmx" aria-label="Close">×</button></div><div class="gbtabs" role="tablist">'+V.map(function(x,i){return'<button type="button" role="tab" data-i="'+i+'"'+(i==cur?' class="on" aria-selected="true"':'')+'>'+x.t+'</button>'}).join('')+'</div><p class="gbmsum">'+esc(v.s)+'</p><dl>'+v.k.map(function(k){return'<dt>'+k[0]+'</dt><dd>'+esc(k[1])+'</dd>'}).join('')+'</dl><p class="gbmsrc">Skill text from the game files.</p>'}
function open(o){p.hidden=!o;b.setAttribute('aria-expanded',o)}
b.addEventListener('click',function(e){e.stopPropagation();open(p.hidden)});
p.addEventListener('click',function(e){e.stopPropagation();var t=e.target.closest('[data-i]');if(t){cur=+t.dataset.i;draw()}else if(e.target.closest('.gbmx'))open(false)});
document.addEventListener('click',function(){open(false)});
document.addEventListener('keydown',function(e){if(e.key=='Escape')open(false)});
draw();
})();
