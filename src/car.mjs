// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Compact fastback. Origin at road level, +X points to the nose.
// All side profiles wind counterclockwise in local XZ coordinates.
export function car({box,prism,loft}) {
  const pearl='#edf3f8', silver='#c9d8e5', alloy='#a0b4c6', waist='#becdd9';
  const tyre='#172331', trim='#233546', dark='#0a1b2c', glass='#173c58';
  const blue='#136dcb', red='#e1394d', head='#d0f8ff', amber='#fda949';
  const sides=[-1,1];
  const corners=(x0,x1,w,c)=>[
    [x0+c,-w],[x1-c,-w],[x1,-w+c],[x1,w-c],
    [x1-c,w],[x0+c,w],[x0,w-c],[x0,-w+c]
  ];

  // Undersill and layered shoulder crease. The narrow glasshouse stands
  // inboard of the wheel arches so the silhouette reads at campus scale.
  prism(corners(-2.03,2.03,.78,.16),.262,.166,trim);
  loft([[-1.916,.28],[1.92,.28],[2.071,.385],[2.071,.689],[1.829,.823],
        [1.032,.936],[-1.619,.936],[-1.961,.876],[-2.069,.768],[-2.069,.408]],0,1.60,pearl);
  prism(corners(-2.084,2.083,.812,.131),.418,.112,silver);
  prism(corners(-2.063,2.06,.813,.09),.712,.052,waist);
  loft([[1.011,.882],[1.885,.817],[1.885,.842],[1.12,.956],[1.011,.956]],0,1.426,pearl);
  loft([[-1.93,.857],[-1.49,.899],[-1.49,.973],[-1.93,.941]],0,1.47,silver);
  prism(corners(-2.007,-1.66,.75,.065),.944,.046,pearl);
  loft([[-1.735,.917],[1.196,.917],[.421,1.446],[.244,1.505],[-.949,1.505],[-1.17,1.455]],
       0,1.424,dark);
  // These two thin panes follow the rake of the A and C pillars.
  loft([[.417,1.431],[1.15,.93],[1.176,.946],[.445,1.449]],0,1.343,glass);
  loft([[-1.716,.95],[-1.695,.939],[-1.162,1.44],[-1.184,1.456]],0,1.327,glass);
  prism(corners(-1.112,.39,.721,.119),1.49,.078,pearl);
  prism(corners(-.869,.227,.567,.057),1.532,.016,'#28485e');

  for(const s of sides){
    // Separate panes, black B pillar, body-colour surround and handles.
    loft([[-1.751,.916],[1.191,.916],[.411,1.458],[.264,1.518],[-1.008,1.518],[-1.19,1.45]],s*.716,.052,silver);
    loft([[-1.59,.956],[1.094,.956],[.371,1.439],[-1.036,1.439]],s*.741,.023,dark);
    loft([[-1.496,.99],[-.452,.99],[-.431,1.403],[-1.016,1.403]],s*.756,.014,glass);
    loft([[-.344,.99],[.944,.99],[.344,1.403],[-.33,1.403]],s*.756,.014,'#214b6a');
    loft([[-.205,1.044],[.056,1.044],[.28,1.364],[.023,1.364]],s*.764,.006,'#305a77');
    box(-.277,s*.803,.58,.018,.012,.62,alloy);
    box(-.01,s*.808,.338,1.994,.028,.061,waist);
    for(const x of [-1.012,-.063])box(x,s*.812,.807,.199,.031,.042,alloy);
    box(.818,s*.795,1.028,.094,.105,.045,trim);
    box(.799,s*.849,1.061,.191,.101,.081,pearl);
    box(.696,s*.849,1.061,.018,.083,.059,glass);
    box(.799,s*.849,1.014,.185,.095,.021,trim);

    // Bumper lights wrap around both front and rear corners.
    box(2.075,s*.531,.661,.045,.412,.104,trim);
    box(2.099,s*.535,.677,.002,.373,.046,head);
    box(2.097,s*.694,.632,.005,.056,.04,amber);
    box(1.923,s*.805,.664,.294,.021,.079,head);
    box(-2.073,s*.54,.69,.044,.395,.126,red);
    box(-2.098,s*.549,.698,.004,.307,.032,'#ff8a71');
    box(-1.937,s*.807,.694,.264,.022,.103,red);
    box(2.084,s*.597,.398,.029,.237,.061,trim);
  }
  // Two plain blue plates, without text or identifiers.
  box(2.076,0,.552,.032,.859,.248,dark);
  for(const z of [.473,.628])box(2.095,0,z,.008,.776,.018,'#405469');
  box(2.095,0,.553,.01,.448,.121,blue);
  box(-2.073,0,.683,.032,.705,.042,red);
  box(-2.081,0,.52,.036,.444,.127,blue);
  box(-2.087,0,.357,.022,1.146,.051,trim);

  // Axle-oriented tyres with a stepped rim and five swept spokes.
  for(const x of [-1.337,1.332])for(const s of sides){
    const ring=(r,y,width,c,n=16)=>loft(Array.from({length:n},(_,i)=>{
      const a=i*2*Math.PI/n;
      return [x+r*Math.cos(a),.356+r*Math.sin(a)];
    }),s*y,width,c);
    loft([[-.377,0],[-.36,.143],[-.271,.269],[-.14,.35],[0,.379],[.14,.35],[.271,.269],[.36,.143],[.377,0]].reverse().map(([u,v])=>[x+u,.356+v]),s*.802,.034,trim);
    ring(.356,.753,.2,tyre);
    ring(.249,.853,.012,alloy);
    ring(.212,.86,.008,trim);
    for(let i=0;i<5;i++){
      const a=i*.4*Math.PI,co=Math.cos(a),si=Math.sin(a);
      loft([[.033,-.026],[.228,-.004],[.203,.056],[.032,.028]]
        .map(([u,v])=>[x+co*u-si*v,.356+si*u+co*v]),s*.865,.008,silver);
    }
    ring(.07,.871,.018,alloy,8);
    ring(.038,.882,.008,trim,8);
  }
}
