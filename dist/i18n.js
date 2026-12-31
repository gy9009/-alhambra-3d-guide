// Language-independent data lives in data.js and gallery.js. Only display text changes.
const EN_SPOTS = `
overview|Alhambra|Alhambra|On Sabika Hill, this red fortress was once the royal city of the Nasrid dynasty. Its art reached its height in the 14th century. After Granada was conquered in 1492, Renaissance architecture was added, creating a palace complex where cultures meet.|Intricate Nasrid carving and geometric water features;Red fortress towers and reflections at the Partal Palace;The contrasting styles of the Generalife gardens and Palace of Charles V
mexuar|Mexuar Hall|Mexuar Hall|One of the earliest administrative spaces encountered in the palace. The sultan discussed affairs of state and administered justice here. Converted into a Christian chapel in the 16th century, it retains elements of both cultures. The Nasrid Palaces have a separate timed entrance near the west side of the Mexuar. Follow the one-way visitor route inside.|Glazed geometric tiles along the lower walls;Wooden ceiling and carved stucco;Chapel elements added later
gold|Golden Room and Comares Façade|Golden Room|The sultan received subjects in the small courtyard, while palace officials used the Golden Room to process orders and documents. The carved Comares façade and discreet entrance illustrate the Islamic palace tradition of concealing splendour within.|Carved stucco on the Comares façade;Delicate windows above the two entrances;Later ornament on the Golden Room's wooden ceiling
ambassadors|Hall of the Ambassadors|Ambassadors' Hall|The throne hall inside the Comares Tower, where the sultan received diplomats. Its intricate star-patterned wooden ceiling and religious inscriptions express Islamic cosmology and royal authority.|Look up at the star-patterned wooden ceiling;Central throne alcove opposite the entrance;Geometric decoration around the nine alcoves
myrtles|Court of the Myrtles|Myrtle Court|The great rectangular pool acts as a mirror, reflecting the Comares Tower, palace arcades and sky. Neatly trimmed myrtle hedges on either side give the courtyard its name.|Symmetrical reflection from the short end of the pool;Light and shade viewed from the arcade;Myrtle hedges beside the pool
lions|Court of the Lions|Lions Court|A royal residential space dating from the reign of Muhammad V. Twelve marble lions support the circular fountain, with four channels leading in different directions. Slender columns give the surrounding arcades an extraordinary lightness.|The twelve carved stone lions;Where the fountain and channels meet;Arcades and muqarnas arches
abenc|Hall of the Abencerrajes|Abencerrajes Hall|On the south side of the Court of the Lions, this hall is renowned for its eight-pointed star-shaped muqarnas dome. Its name recalls a later legend about a noble family, rather than a firmly established historical event.|Eight-pointed star dome;Light across the muqarnas;Central pool and channel leading to the courtyard
kings|Hall of the Kings|Kings' Hall|The hall on the east side of the Court of the Lions was used for royal celebrations. Rare paintings on leather preserve medieval figures and reveal exchanges between Islamic and European Gothic art.|Medieval figure paintings at the far end;Three consecutive ornate arches;Different ceiling structures
sisters|Hall of the Two Sisters|Two Sisters Hall|Named after two great marble slabs in the floor. Its muqarnas dome unfolds in layers from a central star, one of the most refined expressions of Nasrid art.|Look up at the layered star-shaped dome;Light through the upper windows;Fine stucco carving on the walls
lindaraja|Lindaraja Courtyard|Lindaraja Court|A quiet courtyard near the end of the Nasrid Palaces route. Its current layout combines Christian-period alterations with a Baroque fountain, revealing a different historical layer from the earlier Islamic palace.|Central stone fountain;Tall cypresses;Arcades enclosing the courtyard
queen|Queen's Dressing Room Tower|Queen's Tower|Originally a Nasrid viewing pavilion, the tower was transformed into an Italian Renaissance-style loggia and private chamber under Charles V in the 16th century. From the loggia, the Darro Valley and white houses of Albaicín are visible. Its interior is not normally open; check special access arrangements.|Open colonnade facing the city;Nasrid tower combined with Renaissance additions;Darro Valley outside the windows
mirador|Lindaraja Viewpoint|Lindaraja View|Originally an exquisitely decorated lookout over Granada. Later construction enclosed the view within the Lindaraja Courtyard. The coloured mosaics and stucco ornament are exceptionally fine.|Tiny mosaics around the window frames;Muqarnas arches;Courtyard framed by carved windows
bath|Royal Baths of Comares|Royal Baths|Between the Comares and Lions palaces, these surviving Nasrid royal baths have star-shaped openings in the brick vaults that admit daylight. The resting room is decorated with glazed tiles and carved stucco. The baths are generally closed to the public, though parts may be visible through openings from other rooms.|Star-shaped skylights;Glazed tiles and stone columns;Arches and carving in the resting room
partal|Partal Palace|Partal Palace|One of the earliest surviving Nasrid palace structures. A pool reflects the five-arched portico and Ladies' Tower, with views towards Albaicín and the hillside gardens. After visiting the Nasrid Palaces, follow the exit towards the Partal gardens.|Five-arched portico and Ladies' Tower;Long reflecting pool;Gardens and city views
oratory|Partal Oratory|Partal Oratory|A small Nasrid prayer space beside the Partal Palace. Windows facing the city and finely carved stucco connect religious architecture with its garden setting. Check on-site notices for interior access.|Intimate scale of the prayer room;Stucco and window details
yusuf|Palace of Yusuf III Ruins|Yusuf III Palace|The ruins preserve a long pool, building foundations and traces of the original tower. Gardens surround the former central courtyard, offering another way to understand Nasrid palace layouts.|Long pool and courtyard remains;Gardens viewed from higher ground
picos|Tower of the Peaks and Arrabal Gate|Tower of the Peaks|This wall tower has distinctive pointed battlements. The neighbouring Arrabal Gate once connected the palace city to the outside. It contrasts with the later tower-palaces built more for residence.|Silhouette of the pointed battlements;Relationship between tower, gate and wall
captive|Tower of the Captive|Captive Tower|A tower-palace remodelled under Yusuf I. Behind its sturdy defensive exterior lies a residence with elaborate stucco and geometric glazed tiles. Its name comes from the romantic legend of Isabel de Solís. Interior visits are usually available only during rotating special openings.|Contrast between red tower walls and fine interior ornament;Small courtyard surrounded by arcades;Glazed tiles, stucco and decorated window alcoves
princess|Tower of the Princesses|Princesses Tower|Built at the end of the 14th century under Muhammad VII. Its plain exterior conceals a two-storey light-filled court, small marble fountain and delicate arches. Washington Irving's tale of the three princesses made it famous. Interior visits are usually limited to rotating special openings.|Two-storey courtyard;Small polygonal marble fountain;Carved stucco around the court
rey|Little King's Slope|Little King's Slope|Also known as the cobbled slope, this route descends alongside the wall into a narrow valley, connecting the palace city with the Darro Valley.|City walls, cobbled slope and valley
partalsteps|Partal Garden Steps|Garden Steps|Terraced gardens follow the hillside, connecting scattered Nasrid ruins, hedges, cypresses and channels. Climbing the steps and looking back reveals changing views of red palace walls, the Ladies' Tower and reflective water.|Layered terraces and stone steps;Channels, cypresses and red towers;Look back towards the Partal Palace
royalcanal|Royal Water Channel|Royal Canal|An important Nasrid hydraulic system carrying water to the Generalife, gardens and palace city.|Water channels and changes in garden elevation
auditorium|Generalife Open-air Theatre|Open-air Theatre|An open-air performance venue beside the Generalife gardens, associated with Granada's music and dance events.|Stage, seating and surrounding gardens
lower|Lower Generalife Gardens|Lower Gardens|Geometric gardens leading to the Generalife, with hedges, cypresses, water features and paths. Some gardens were designed later; even in winter, the evergreen plants and architecture are worth seeing.|Cypresses and trimmed hedges;Channels and garden paths;Views towards the distant fortress
medieval|Medieval Lane|Medieval Lane|A historic passage leading to the Generalife buildings, preserving the proportions of a narrow walled space.|Successive doorways along the narrow lane
descab|Dismounting Courtyard|Dismounting Court|A transitional courtyard before entering the Generalife, named for the practice of visitors dismounting from their horses. Its modest entrance contrasts with the refined water gardens inside.|Small courtyard and entrance building;Change in scale from entrance to palace
acequia|Court of the Water Channel|Water Court|The Generalife's signature long water court. The Royal Water Channel supplied the estate; later fountains form rhythmic arches of water across it.|Intersecting jets of water;Arches at the end of the courtyard;Water sounds and shaded gardens
sultana|Sultana's Courtyard|Sultana's Court|A more intimate garden within the Generalife, historically associated with the palace baths. Local legends connect an old cypress with the sultana, but should not be taken entirely as historical fact.|Pool and surrounding fountains;Old cypress and greenery;Intimate courtyard proportions
water|Water Staircase|Water Staircase|Steps leading to the upper Generalife. Inverted tiles on the walls form channels that carry water down the stairway, creating a cool retreat beneath the trees.|Running water on both sides;Shaded stairway;Ingenious royal water engineering
romantic|Romantic Viewpoint|Romantic View|A Neo-Gothic viewpoint built in 1836 at the upper end of the Water Staircase. Its pointed arches contrast with nearby Nasrid architecture, showing how the Generalife continued to evolve over the centuries.|Neo-Gothic pointed windows;Gardens and city from above
upper|Upper Generalife Gardens|Upper Gardens|The higher gardens unfold in terraces along the terrain. Shade, clipped hedges, water and paths continue the royal estate's tradition as a retreat.|Paths and clipped hedges;Arrangement of shade and water
amigos|House of the Friends|Friends' House|A historic building within the Generalife garden area, along the visitor route.|Relationship between building and gardens
access|Main Visitor Entrance|Main Entrance|Visitor services at the eastern entrance, including information and ticketing. Ticket holders may also enter via the Gate of Justice. From here, visitors can reach the Generalife or the palace complex. Located east of the Generalife.|Directions into and out of the complex
plaza|Alhambra Square|Alhambra Square|A public space near the eastern entrance, serving as a landmark when arriving at the palace gardens.|Entrance direction
archive|Library and Archives|Library & Archives|An institution dedicated to preserving and researching the history of the Alhambra.|Location of archive and research facilities
reserve|Museum Reserve Area|Museum Reserve|Facilities for preserving and managing artefacts, not a regular visitor attraction.|Facility location
huertas|Royal Orchards|Royal Orchards|Historic agricultural terraces on the Generalife hillside. Nasrid engineers used the Royal Water Channel to irrigate fruit trees and crops, with the stepped terrain allowing water to flow down from higher ground.|Terraced retaining walls;Elevation of orchards relative to the Generalife
albercones|Historic Reservoirs|Reservoirs|Reservoirs on the outer Generalife water system collected, raised and stored water for the higher gardens. The surviving installations reflect alterations over several periods.|Groups of reservoirs;Waterworks and the hillside above
silla|Santa Elena Castle|Santa Elena Castle|Medieval defensive ruins on the hillside above the Generalife, once protecting the estate, orchards and crucial waterworks. The high ground overlooks the palace complex and Granada.|Remains of walls on high ground;Views towards the Generalife and old city
dararusa|Dar al-Arusa Palace Ruins|Dar al-Arusa|Nasrid palace ruins high on the Hill of the Sun. Archaeological remains include rooms around a courtyard, water storage and bath structures; today these are ruins, not an intact palace.|Archaeological courtyard and pool layout;Foundations on the hillside
homenaje|Keep|Keep|An important tower at the eastern end of the Alcazaba and a core structure of the early Nasrid fortress. Its thick walls and layered spaces illustrate military architecture outside the palaces.|Proportions of walls and towers;View of the Keep and Broken Tower from the square
cubo|Round Tower|Round Tower|A circular tower at the eastern end of the fortress, illustrating the evolution of defensive architecture over time.|Tower silhouette and walls leading towards the palace district
barrio|Royal Guard Quarters Ruins|Guard Quarters|Surviving residential foundations inside the fortress once housed the royal guard responsible for protecting the palace city. Low walls outline homes, passages and courtyards, revealing daily life in the complex.|Residential plans outlined by low stone walls;Relationship between quarters and ramparts
alcazaba|Watchtower|Watchtower|One of the oldest military areas of the Alhambra, once occupied by the royal guard. Climb the Watchtower for views of Granada, Albaicín and, in clear weather, the snow-capped mountains.|Red-brown ramparts and guard quarters ruins;Torre de la Vela watchtower;Panorama of Granada and distant mountains
armas|Tower of the Arms|Arms Tower|An old gate tower on the north side of the fortress, linking the walls with a historic approach into the city.|Tower and steep hillside
adarves|Rampart Garden|Rampart Garden|A narrow garden along the southern walls of the Alcazaba, combining red-brown defensive architecture with flowers, trees and water. It also offers views of Granada's hillside cityscape.|Garden and greenery beside the ramparts;City views from the garden
mosquebath|Mosque Baths|Mosque Baths|Historic baths near the former main mosque of the palace city, distinct from the Comares Royal Baths.|Stone arches, brick vaults and daylight openings
church|Church of Santa María|Santa María Church|A Christian-period church built in the area of the former main mosque, reflecting the changes after 1492.|Bell tower and church façade
carlos|Palace of Charles V|Charles V Palace|A Renaissance palace commissioned by Charles V in the 16th century. A square building encloses a vast circular courtyard, its two storeys of classical columns contrasting sharply with the Nasrid Palaces' delicate ornament.|Circular courtyard within the square exterior;Two levels of classical columns;Contrast with neighbouring Islamic palaces
museum|Palace Museums|Palace Museums|The museums in the Palace of Charles V exhibit archaeological finds, architectural ornament and art collections.|Nasrid craftsmanship and architectural fragments
wine|Wine Gate|Wine Gate|An important gateway connecting the Cisterns Square with the old palace city. Its two façades preserve Nasrid horseshoe arches and ornament, bearing witness to the city's everyday circulation.|The two distinct façades;Glazed tiles and horseshoe arches
aljibes|Cisterns Square|Cisterns Square|A wide plaza between the Alcazaba and the palace district, named after the underground cisterns. It links several major historic areas of the Alhambra.|Square and fortress walls;View towards the Wine Gate
carros|Gate of the Carts|Carts Gate|A passage opened in the walls in the 16th century for construction of the Palace of Charles V, illustrating alterations during the Christian period.|Gateway and southern ramparts
seven|Gate of the Seven Floors|Seven Floors Gate|A Nasrid gate in the southern wall, once leading to the artisans' district. After historical damage it was rebuilt.|Circular defensive structures and gateway
abruins|Abencerrajes Palace Ruins|Abencerrajes Ruins|An archaeological site in the old palace city, distinct from the hall of the same name in the Nasrid Palaces.|Foundations and courtyard spaces
parador|Convent of San Francisco|San Francisco Convent|The former convent is now a historic hotel and retains traces of different architectural periods.|Courtyard and historic façades
sanfran|San Francisco Gardens|San Francisco Gardens|Near the former Convent of San Francisco, later converted into a state-run hotel. Gardens, ruins and quiet courtyards reveal the layers of history after the palace changed hands. Access to the hotel's interior differs from the public garden paths.|Garden vegetation and historic remains;Contrast between red walls and gardens
granadas|Gate of the Pomegranates|Pomegranate Gate|A Renaissance entrance to the Alhambra woodland, topped with carved pomegranates that echo Granada's name. Beyond the gate, the left path leads to the Gate of Justice and the right path towards the Red Towers.|Pomegranate carvings and shaded gateway
pilar|Fountain of Charles V|Charles V Fountain|A Renaissance carved stone fountain beside the Gate of Justice, with a layered, symmetrical composition. Three water-spouting masks and the emperor's inscription illustrate public art of the Christian royal period.|Carved masks and three water outlets;Emperor's inscription at the centre
justice|Gate of Justice|Gate of Justice|A monumental Nasrid gateway built under Yusuf I. The hand on the outer arch and key on the inner arch are famous symbolic carvings; the massive tower and winding passage reflect defensive architecture. Ticket holders can enter here and follow the Wine Gate and Cisterns Square to the Nasrid Palaces ticket check. This gate is not the Nasrid Palaces checkpoint. From central Granada's Plaza Nueva, climb Cuesta de Gomérez, pass through Puerta de las Granadas and take the left uphill path (Cuesta empedrada) to the Gate of Justice.|Plaza Nueva → Cuesta de Gomérez → Puerta de las Granadas → left uphill woodland path → Gate of Justice;Great horseshoe arch;Hand on the outer arch and key on the inner arch
bib|Bibarrambla Gate|Bibarrambla Gate|An old gate from Granada's city walls, later relocated and rebuilt in the Alhambra woodland.|Ancient stone gateway among the trees
ganivet|Ángel Ganivet Monument|Ganivet Monument|A monument along the woodland paths commemorating the Granada writer Ángel Ganivet.|Monument and woodland
irving|Washington Irving Monument|Irving Monument|Commemorates the American writer who lived in the Alhambra and wrote stories about it.|Statue and woodland paths
acosta|Rodríguez-Acosta Estate|Acosta Estate|An artistic estate built on the hillside by painter Rodríguez-Acosta. Layered terraces and white buildings reveal a distinctive 20th-century design.|White buildings, terraces and gardens
bermejas|Red Towers Fortress|Red Towers|Defensive structures on a separate hill southwest of the palace city, distinguished by their red-brown walls and towers.|Towers and distant hillside views
porcel|Porcel Estate|Porcel Estate|A cultural space near the Red Towers, connected to Granada's diverse history.|Estate and surrounding streets
martires|Mártires Estate|Mártires Estate|A historic estate south of the palace complex, known for varied garden styles, courtyards, pools and panoramic views.|Gardens, still water and shaded architecture
falla|Manuel de Falla House and Concert Hall|Falla House|A cultural site associated with Spanish composer Manuel de Falla's life in Granada.|House façade and garden
`.trim().split('\n').reduce((o,line)=>{const [id,name,short,desc,look]=line.split('|');o[id]={name:name.trim(),short,desc,look:look.split(';')};return o},{});
const EN_GROUPS={
 all:["Overview","Overview"],nasrid:["Nasrid Palaces","Nasrid Palaces"],partal:["Partal Gardens & Towers","Partal Gardens"],generalife:["Generalife","Generalife"],alcazaba:["Alcazaba Fortress","Alcazaba"],carlos:["Charles V Palace & Surroundings","Charles V Palace"],medina:["San Francisco District","San Francisco"],forest:["Gate of Justice & Woodland","Gate of Justice"],bermejas:["Red Towers & Estates","Red Towers"],martires:["Mártires Estate","Mártires Estate"],entrance:["Main Visitor Entrance","Main Entrance"]
};
const EN_PHOTOS=`
overview|Palace complex in warm morning light / Golden Alhambra at moonrise
mexuar|Bright wooden ceiling, columns and geometric tiles / Arch, glazed tiles and window sidelight (composition reference) / Glazed geometric tiles
gold|Comares façade framed by a carved arcade / Central fountain and full courtyard façade / Detail of carved doorway and glazed dado / Three-arched portico beside the Golden Room
myrtles|Comares Tower and clear, complete central-axis reflection (composition reference)
ambassadors|Entire wooden dome, upper windows and carved walls / Close-up of wall inscriptions, foliage and traces of colour / Light in twin window alcoves and glazed tiles / Three window alcoves and the full hall
lions|Lion Fountain, stone lions and colonnade (selected main photo) / Light and depth beneath the arcade / View framed by carved arches
abenc|Complete star-shaped muqarnas dome and pale stucco details / Symmetrical composition of twin arches and carved walls
kings|Warm-toned arcades and spatial depth / Ceiling paintings
sisters|Muqarnas dome and symmetrical geometry / Upward side view of honeycomb vault and windows
mirador|Carved interior arch and greenery outside / Symmetrical carved arched windows and greenery
lindaraja|Overhead courtyard view of trees and fountain / Hedges, cypresses, fountain and enclosed courtyard (composition reference; exact viewpoint unverified) / Low-angle fountain and arcade composition
bath|Star-shaped skylights and arches / Columns and glazed wall tiles / Royal baths resting space
partal|Reflection of the tower and five-arched portico / Palace viewed across the garden and pool
lower|Long channel between clipped hedges / Flowering arbor and winding path
acequia|Arch framing the central water channel and palace beyond / Depth created by planters, garden and channel
sultana|View through a shaded green arch / Pool, cypresses and fountains around the court
water|Shaded steps and the side water channels / Circular landing and fountain on the Water Staircase / Close-up of clear water flowing along the stone channel
alcazaba|Fortress towers viewed from the guard quarters ruins / Walls in the foreground, Granada valley and white houses (exact viewpoint unverified) / Watchtower and castle tower details
carlos|Warm-toned circular stone colonnade / Looking up at the circular courtyard and blue sky / Curved colonnade and slanting sunlight
queen|Upper loggia of the Queen's Tower / Tower and Granada cityscape
partalsteps|Layered gardens and reflections from above / Flowering trees and the Partal Palace / Hedges and garden steps
captive|Carved arch inside the Captive Tower / Carved arch and greenery outside / Captive Tower and city walls
princess|Twin arches framing the courtyard and walls outside the tower / Arcades and ceiling details in the Princesses Tower / Princesses Tower surrounded by trees
homenaje|Castle keep and square in warm sunlight
barrio|Guard quarters ruins and towers from above / Low ruins against the Sierra Nevada (exact viewpoint unverified)
adarves|On-site photograph / Shaded rampart garden path
oratory|Carved oratory façade and twin arched windows / View into the arcade between columns
yusuf|Pool and axial fountain in the garden ruins / Flowers and palace ruins
picos|Tower of the Peaks and walls from the Generalife
descab|On-site photograph
romantic|On-site photograph
upper|Fountains with the Romantic Viewpoint beyond / Stone steps and water surrounded by greenery
sanfran|On-site photograph
wine|Gate of the Carts front, horseshoe arch and complete eaves
aljibes|On-site photograph
justice|Red-brick tower and great horseshoe gateway / Fine carvings above the gateway
pilar|On-site photograph
rey|Winding path along the city walls / On-site photograph
armas|On-site photograph
cubo|On-site photograph
royalcanal|Successive arches of the masonry aqueduct / Royal Water Channel bridge crossing the ravine
seven|On-site photograph
abruins|On-site photograph
mosquebath|On-site photograph / Exterior of the bath building amid greenery
parador|Brick arches framing courtyard fountain and greenery (composition reference) / Courtyard fountain and white arcade
church|On-site photograph / Church bell tower viewed through cypresses
martires|Garden viewed from the courtyard arcade / Reflections of the pond and stone structure on the island
museum|Museum artefacts
acosta|White modernist architecture among cypresses / On-site photograph
falla|White house in sunlight and greenery / Blue wooden door and white walls
granadas|Frontal composition of the three-arched Pomegranate Gate beneath trees / Lintel and carved pomegranate details
bib|Woodland seen through an old gate
bermejas|On-site photograph
irving|On-site photograph
ganivet|Monument and statue in the woodland
albercones|Reservoirs and water channels
dararusa|Palace ruins
silla|Distant view from the castle lookout
auditorium|Generalife open-air theatre seating, stage and cypresses
huertas|Huerta Colorá orchards and terraced vegetable beds at the Generalife
amigos|House of the Friends ruins and courtyard from above
medieval|Actual stone walls of the medieval lane (2013 archaeological record before restoration)
access|Main visitor entrance, map and ticket facilities
plaza|Square and visitor services outside the entrance
archive|Official library collection
reserve|Architectural fragments and museum storage
carros|Masonry walls and gateway of the Gate of the Carts
porcel|White buildings and shaded garden of the Porcel Estate
`.trim().split('\n').reduce((o,line)=>{const [id,values]=line.split('|');o[id]=values.split(' / ');return o},{});
const EN_TEXT={
"阿尔罕布拉宫":"Alhambra","官方地图":"Official map","萨比卡山丘上的王宫、堡垒与园林，见证了格拉纳达最后一个伊斯兰王朝的辉煌。14世纪的纳斯里艺术，在水影、拱廊和穹顶之间达到巅峰。":"The palaces, fortress and gardens on Sabika Hill bear witness to Granada's last Islamic dynasty. In the 14th century, Nasrid art reached its height in shimmering pools, arcades and domes.",
"景区":"Areas","宫城全景":"Palace overview","返回全景":"Overview","全屏地图":"Full-screen map","退出全屏":"Exit full screen","可旋转缩放的宫城示意模型":"Interactive, rotatable and zoomable palace model","宫城示意":"Site model","拖动旋转 · 双指缩放":"Drag to rotate · Pinch to zoom","逆时针旋转":"Rotate counterclockwise","顺时针旋转":"Rotate clockwise","放大":"Zoom in","缩小":"Zoom out","俯视":"Top view","重置":"Reset","游览路线":"Routes","游览路线图例":"Walking route legend","步行接入：新广场 → 石榴门 → 左侧步道 → 正义之门":"Walk from Plaza Nueva via the Pomegranate Gate and left uphill path to the Gate of Justice","纳斯里宫与帕塔尔":"Nasrid Palaces & Partal","赫内拉利费":"Generalife","红塔堡垒与庄园 · 扩展票":"Red Towers & Estates · Extended ticket","路线示意 · 宫内按检票及现场引导 ·":"Routes are schematic · Follow ticket checks and on-site directions ·","官方路线图":"Official route map","景点分类":"Attraction categories","核心景点":"Highlights","延伸景点":"Additional sights","景区索引":"Explore the areas","入口与服务":"Entrance & services","本区景点":"Explore this area","代表性实景照片":"Main photograph","阿尔罕布拉宫3D沙盘全景":"Alhambra 3D model overview","取景参考":"Photography guide","实景照片":"Photographs","建筑细节":"Architectural details","资料与照片来源":"Sources & photo credits","上一处":"Previous","下一处":"Next","摄影参考一":"Photography reference 1","摄影参考二":"Photography reference 2","参观须知":"Visitor information","关闭照片":"Close photograph",
"新广场方向":"To Plaza Nueva","游客主入口":"Main entrance","正义之门":"Gate of Justice","纳宫检票口":"Nasrid ticket check","往帕塔尔出口":"Exit to Partal","，步行接入方向":", walking approach","，一级景区":", main area","，路线标记":", route marker","，延伸景点":", additional sight","，核心景点":", highlight",
"格拉纳达 · 世界文化遗产":"Granada · World Heritage","服务与导航":"Services & navigation","夏宫周边":"Generalife surroundings","用户提供的取景参考":"User-supplied composition reference","用户提供的取景参考（截图裁切）":"User-supplied composition reference (cropped screenshot)","用户提供":"User supplied","用户提供的照片参考（截图裁切）":"User-supplied photo reference (cropped screenshot)","西葡行者小迪（用户提供截图）":"Xiaodi, Spain and Portugal Traveller (user-supplied screenshot)","来源网页":"Source page","UNESCO 世界遗产中心":"UNESCO World Heritage Centre","阿尔罕布拉宫官网":"Official Alhambra website","纳斯里宫建筑平面图 · 官方档案":"Nasrid Palaces plan · Official archive","1892 年建筑平面图":"1892 architectural plan","查看":"View "
};
let language="zh";
const tr=(s)=>language==="en"?(EN_TEXT[s]??s):s;
function countLabel(n,kind){if(language==="zh")return n+(kind==="area"?" 个区域":kind==="facility"?" 处设施":" 处景点");const word=kind==="area"?"area":kind==="facility"?"facility":"sight";return n+" "+(n===1?word:kind==="facility"?"facilities":word+"s")}
const originalGroups=groups.map(g=>({g,name:g.name,short:g.short}));
const originalSpots=spots.map(s=>({s,name:s.name,short:s.short,desc:s.desc,look:s.look,category:s.category}));
const originalPhotos=Object.entries(galleryAssets).flatMap(([id,entries])=>entries.map((entry,index)=>({id,index,entry,alt:entry.alt,credit:{...entry.credit}})));
const staticLocale=[];
function captureStaticLocale(){
 if(typeof document.createTreeWalker!=="function")return;
 const walk=document.createTreeWalker(document.body,4);
 while(walk.nextNode()){const node=walk.currentNode,raw=node.nodeValue,zh=raw.trim();if(EN_TEXT[zh])staticLocale.push(()=>{node.nodeValue=raw.replace(zh,tr(zh))})}
 for(const el of document.querySelectorAll("[aria-label], [title], [alt]"))for(const attr of ["aria-label","title","alt"]){const zh=el.getAttribute(attr);if(zh&&EN_TEXT[zh])staticLocale.push(()=>el.setAttribute(attr,tr(zh)))}
}
function applyLanguage(next){
 language=next==="en"?"en":"zh";
 if(document.documentElement)document.documentElement.lang=language==="en"?"en":"zh-CN";
 for(const {g,name,short} of originalGroups){g.name=language==="en"?EN_GROUPS[g.id][0]:name;g.short=language==="en"?EN_GROUPS[g.id][1]:short}
 for(const {s,name,short,desc,look,category} of originalSpots){const en=EN_SPOTS[s.id];s.name=language==="en"?en.name:name;s.short=language==="en"?en.short:short;s.desc=language==="en"?en.desc:desc;s.look=language==="en"?en.look:look;s.category=category?tr(category):category}
 for(const {id,index,entry,alt,credit} of originalPhotos){entry.alt=language==="en"?EN_PHOTOS[id][index]:alt;for(const k of ["title","artist","credit"])if(credit[k]!==undefined)entry.credit[k]=tr(credit[k])}
 staticLocale.forEach(fn=>fn());
 for(const lang of ["zh","en"]){const b=document.getElementById("lang-"+lang);if(b)b.setAttribute("aria-pressed",String(language===lang))}
}
function initialLanguage(){
 try{const param=new URLSearchParams(window.location.search).get("lang");if(param==="en"||param==="zh")return param}catch{}
 try{const stored=localStorage.getItem("alhambra-language");if(stored==="zh"||stored==="en")return stored}catch{}
 return typeof navigator==="undefined"||/^zh/i.test(navigator.language||"")?"zh":"en";
}
captureStaticLocale();applyLanguage(initialLanguage());
