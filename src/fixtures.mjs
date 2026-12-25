// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Miniatures in metres. All primitives take their CENTRE, and Z is up.
// The footprint centre is (0,0,0); faces and display panels look toward -Y.
export function fixtures({box, cyl}) {
  const B=box, C=cyl;
  const shell='#eef3f5', frost='#c5d3de', metal='#91a8b9', slate='#465e74',
        navy='#263c54', ink='#14293e', black='#0a1c30', blue='#2986dd',
        screen='#54c7f4', cyan='#83ecf9', led='#52edbe', wood='#d9a269',
        oak='#ac6f42', yellow='#ffb12a', orange='#ed7718';
  const sides=[-1,1];

  function chair(x,y,face=1,office=false){
    const cloth=office?'#305778':'#698fa9';
    if(office){
      B(x,y,.079,.57,.065,.061,slate);
      B(x,y,.079,.065,.57,.061,slate);
      for(const s of sides){
        B(x+s*.248,y,.041,.068,.083,.082,ink);
        B(x,y+s*.248,.041,.083,.068,.082,ink);
      }
    }else B(x,y,.031,.44,.41,.062,slate);
    C(x,y,.237,.056,.405,metal,8);
    B(x,y,.449,.55,.492,.10,cloth);
    B(x,y-.217*face,.676,.52,.075,.48,navy);
    B(x,y-.228*face,.821,.508,.093,.246,cloth);
    if(office){
      for(const s of sides){
        B(x+.269*s,y-.085*face,.545,.04,.08,.20,slate);
        B(x+.269*s,y-.035*face,.645,.065,.29,.047,slate);
      }
    }
  }

  function monitor(x,y,base,face=-1,w=.9){
    const h=w*.588;
    B(x,y-.035*face,base+.019,w*.45,.205,.038,slate);
    B(x,y-.064*face,base+.20,.073,.075,.4,metal);
    B(x,y,base+.15+h/2,w,.076,h,ink);
    B(x,y+.04*face,base+.15+h/2,w-.06,.012,h-.063,blue);
    B(x+w*.107,y+.049*face,base+.15+h*.51,w*.55,.01,h*.62,screen);
    B(x-w*.269,y+.049*face,base+.15+h*.68,w*.15,.01,h*.27,cyan);
    B(x,y+.416*face,base+.017,.53,.168,.034,navy);
    B(x+.397,y+.409*face,base+.02,.083,.127,.04,frost);
  }

  function bench(){
    // 3.94 x 2.12. Two stations share a rail, a cable trough and a central drawer unit.
    B(0,.467,.738,3.94,1.024,.084,shell);
    B(0,.467,.693,3.91,1.015,.033,wood);
    B(0,.767,.557,3.76,.156,.204,slate);
    B(0,.893,.788,3.57,.075,.018,metal);
    B(0,.876,.976,3.76,.047,.38,frost);
    B(0,.436,.337,.407,.735,.652,metal);
    for(let i=0;i<3;i++){
      B(0,.060,.14+i*.206,.39,.034,.19,frost);
      B(0,.032,.18+i*.206,.115,.023,.027,slate);
    }
    for(const s of sides){
      for(const y of [.051,.863]) B(s*1.849,y,.349,.079,.077,.698,slate);
      B(s*1.849,.455,.036,.093,.944,.072,slate);
      monitor(s*.945,.631,.78);
      chair(s*.945,-.604,1,true);
      B(s*1.635,.554,.796,.23,.304,.032,s>0?wood:blue,-.1*s);
      B(s*1.635,.554,.818,.215,.273,.012,shell,-.1*s);
    }
    C(-.145,.604,.878,.076,.196,navy,8);
    C(-.145,.604,.979,.062,.01,wood,8);
  }

  function racks(){
    // Recessed switch shelves and alternating server sleds with two status-light banks.
    for(const s of sides){
      const x=s*.52;
      B(x,.006,.081,.98,1.035,.162,black);
      B(x,.033,1.275,.985,.928,2.261,navy);
      B(x,-.433,1.265,.896,.063,2.145,black);
      B(x,.003,2.402,1.012,1.064,.096,slate);
      for(const side of sides){
        B(x+side*.459,-.48,1.265,.073,.115,2.226,metal);
        B(x+side*.462,-.542,1.256,.023,.012,2.164,frost);
      }
      B(x,-.495,2.294,.864,.085,.109,metal);
      B(x-.165,-.542,2.296,.42,.014,.046,shell);
      B(x+.277,-.542,2.296,.15,.014,.042,blue);
      B(x,-.49,.238,.849,.076,.118,slate);
      for(let i=0;i<7;i++){
        const z=.454+i*.265;
        B(x,-.482,z,.815,.048,.166,i%3===1?slate:navy);
        B(x-.105,-.51,z,.51,.013,.084,ink);
        B(x+.289,-.518,z,.106,.025,.047,(i+(s>0?1:0))%4===0?screen:led);
      }
      for(let j=0;j<3;j++) B(x-.215+j*.215,.023,2.448,.117,.712,.004,ink);
    }
  }

  // Horizontal links between vertical-axis joints of a small SCARA pick-and-place arm.
  function armLink(a,b,z,height,width,color){
    const dx=b[0]-a[0],dy=b[1]-a[1];
    B((a[0]+b[0])/2,(a[1]+b[1])/2,z,Math.hypot(dx,dy),width,height,color,Math.atan2(dy,dx));
  }
  function cell(){
    const drum=(x,y,z,r,h,c,n=8)=>cyl(x,y,z,r,h,c,n);
    // The front conveyor is mechanically separate from the robot pedestal behind it.
    for(const x of [-2.73,-.05,2.73]){
      for(const y of [-1.06,-.158])B(x,y,.383,.118,.121,.766,slate);
      B(x,-.609,.225,.107,.887,.094,metal);
    }
    B(0,-.609,.756,6.27,1.037,.199,navy);
    for(const y of [-1.157,-.061])B(0,y,.803,6.36,.095,.181,metal);
    for(let i=0;i<15;i++) B(-2.91+i*.418,-.609,.879,.343,.964,.071,i%2?frost:metal);
    for(const x of [-2.517,-.885,1.698]){
      B(x,-.609,1.041,.653,.57,.254,wood);
      B(x,-.609,1.174,.114,.573,.016,shell);
    }
    // Inspection portal and a small operator terminal.
    for(const y of [-1.143,-.056])B(-1.72,y,1.48,.25,.175,1.21,shell);
    B(-1.72,-.598,2.055,.655,1.342,.227,frost);
    B(-1.72,-.602,1.899,.512,.903,.093,navy);
    B(-1.72,-.602,1.829,.257,.651,.055,screen);
    B(-1.72,-1.224,2.044,.532,.072,.124,navy);
    B(-1.72,-1.266,2.044,.331,.025,.051,led);
    B(-2.632,.619,.627,.965,.868,1.254,metal);
    B(-2.632,.19,.644,.856,.052,1.097,shell);
    B(-2.632,.574,1.487,.798,.416,.497,slate);
    B(-2.632,.341,1.486,.666,.063,.39,ink);
    B(-2.632,.304,1.486,.571,.026,.285,blue);
    C(-2.912,.735,1.955,.046,.501,slate,8);
    C(-2.912,.735,2.238,.073,.158,led,8);
    // Bolted pedestal, shoulder, articulated elbow, quill and open parallel jaws.
    const a=[.068,.726],b=[.984,.683],c=[1.698,-.61];
    B(a[0],a[1],.129,.976,.992,.258,navy);
    drum(...a,.359,.418,.259,orange);
    drum(...a,.531,.358,.152,ink);
    drum(...a,1.202,.309,1.221,yellow);
    drum(...a,1.819,.353,.139,slate);
    armLink(a,b,1.954,.267,.511,yellow);
    drum(...a,1.983,.333,.297,yellow);
    drum(...a,2.151,.251,.076,orange);
    drum(...b,1.942,.306,.326,orange);
    drum(...b,2.126,.274,.075,ink);
    armLink(b,c,2.241,.234,.395,yellow);
    drum(...b,2.245,.281,.24,yellow);
    drum(...b,2.402,.199,.103,slate);
    drum(...c,2.218,.224,.295,orange);
    drum(...c,2.421,.142,.111,ink);
    drum(...c,1.821,.092,.526,metal);
    drum(...c,1.542,.148,.175,navy);
    B(...c,1.428,.677,.214,.134,slate);
    for(const s of sides) B(c[0]+s*.299,c[1],1.269,.077,.19,.254,orange);
  }

  function greenery(x,y,z,s){
    const pot='#d3e1e2', earth='#5b473d';
    const potPart=(zz,r,h,c)=>C(x,y,z+zz*s,r*s,h*s,c,10);
    potPart(.035,.174,.07,slate);
    potPart(.225,.214,.365,pot);
    potPart(.398,.232,.082,shell);
    potPart(.44,.199,.015,earth);
    potPart(.813,.033,.756,'#407465');
    const colors=['#31967f','#58b999','#287566','#76c69b'];
    for(let j=0;j<10;j++){
      const angle=.51+j*2.4, r=(.191-.0075*j)*s, zz=z+s*(.628+j*.068);
      const dx=Math.cos(angle),dy=Math.sin(angle);
      B(x+dx*r*.63,y+dy*r*.63,zz,r*1.46,.07*s,.092*s,colors[(j+2)%4],angle);
      B(x+dx*r*1.59,y+dy*r*1.59,zz+.047*s,r*1.44,.152*s,.116*s,colors[j%4],angle);
    }
    potPart(1.232,.094,.213,'#6dcda3');
  }
  function plant(){greenery(0,0,0,1)}
  function reception(){
    // Counter return panels, a warm slatted fascia, a narrow shadow gap and stone cap.
    B(0,-.422,.065,3.892,.718,.13,navy);
    B(0,-.461,.46,3.986,.701,.701,oak);
    B(0,-.158,.801,4.132,1.15,.091,shell);
    B(0,-.703,.887,4.075,.225,.494,frost);
    B(0,-.652,1.132,4.188,.421,.092,shell);
    B(0,-.819,1.013,3.993,.03,.055,'#ffd491');
    for(const s of sides) B(s*1.994,-.382,.584,.113,.846,1.089,shell);
    for(let i=0;i<14;i++)B(-1.785+i*.269,-.827,.502,.11,.081,.738,wood);
    monitor(-.351,-.148,.8465,1,.847);
    B(-.351,-.19,1.264,.476,.017,.046,metal);
    chair(-.386,.602,-1);
    // Visitor terminal facing the lobby.
    B(1.398,-.654,1.203,.321,.233,.057,slate);
    B(1.398,-.654,1.312,.095,.097,.204,metal);
    B(1.398,-.654,1.49,.446,.095,.282,navy);
    B(1.398,-.706,1.49,.39,.019,.229,screen);
    greenery(-1.683,-.641,1.178,.544);
  }
  function meeting(){
    // Six seats. Solid timber top with an inset power rail and two open notebooks.
    for(const x of [-1.439,1.439]){
      B(x,0,.05,.446,.947,.1,slate);
      B(x,0,.38,.262,.742,.694,metal);
    }
    B(0,0,.697,4.299,1.098,.108,oak);
    B(0,0,.777,4.562,1.29,.093,wood);
    B(0,0,.834,2.468,.127,.026,navy);
    for(const x of [-.895,.895])B(x,0,.853,.275,.082,.025,metal);
    for(const x of [-1.445,0,1.445])
      for(const s of sides) chair(x,-1.012*s,s);
    for(const s of sides){
      const x=1.431*s;
      B(x,s*.345,.849,.613,.373,.044,frost);
      B(x,s*.345,.874,.469,.197,.014,slate);
      B(x,s*.179,1.025,.613,.042,.369,navy);
      B(x,s*.205,1.025,.559,.016,.322,screen);
      B(-x,s*.381,.842,.394,.281,.036,shell,s*.148);
      B(-x,s*.381,.87,.302,.026,.024,blue,s*.148);
    }
    C(0,0,.894,.153,.09,slate,10);
    C(0,0,.949,.104,.026,cyan,10);
  }
  function camera(){
    // Wall bracket and stepped gimbal dome. Mount flush at local y=+.255.
    B(0,.221,.338,.232,.068,.282,frost);
    B(0,.085,.413,.148,.313,.089,shell);
    C(0,-.066,.399,.143,.122,shell);
    C(0,-.066,.319,.205,.104,shell);
    C(0,-.066,.246,.197,.054,metal);
    C(0,-.066,.182,.174,.088,ink);
    C(0,-.066,.112,.154,.061,navy);
    C(0,-.066,.064,.108,.041,slate);
    B(0,-.221,.152,.143,.063,.119,black);
    B(0,-.255,.152,.075,.014,.073,blue);
    B(.018,-.264,.169,.025,.007,.024,cyan);
    B(.112,-.232,.318,.031,.026,.023,led);
  }
  return {bench,racks,cell,reception,plant,meeting,camera};
}
