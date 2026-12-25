// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
// Outdoor IP intercom. Metres, origin on the paving, front facing -Y.
// Suggested leader target: centre of the call key, [0, -0.141, 1.138].
export function intercom({box,cyl}){
  const steel='#c1d2df', edge='#e7eff4', graphite='#253b50', glass='#0c1f31',
        black='#071422', blue='#2897d3', ice='#92edff', green='#4adebe';
  const sides=[-1,1];
  // Anchored plinth. The enclosure slips over a recessed dark collar.
  box(0,0,.029,.526,.392,.058,graphite);
  box(0,0,.066,.472,.314,.036,steel);
  for(const x of sides)for(const y of sides)
    cyl(.197*x,.124*y,.091,.014,.017,edge,6);
  box(0,0,.116,.361,.151,.074,black);
  box(0,0,.878,.404,.183,1.484,steel);
  box(0,.086,.888,.352,.022,1.433,graphite);
  for(const side of sides)box(.201*side,0,.88,.015,.191,1.488,edge);

  // Lower service door and a narrow illuminated locator.
  box(0,-.094,.566,.321,.012,.779,graphite);
  box(0,-.101,.566,.307,.011,.762,'#839eb4');
  box(0,-.108,.899,.148,.006,.024,ice);
  box(0,-.108,.242,.234,.005,.016,graphite);

  // Sealed display module and the shallow overhanging rain hood.
  box(0,-.099,1.312,.372,.041,.633,graphite);
  box(0,-.121,1.318,.339,.012,.587,glass);
  box(0,-.044,1.656,.439,.299,.048,graphite);
  box(0,-.044,1.637,.414,.296,.017,edge);
  for(const side of sides)box(.189*side,-.132,1.532,.017,.107,.206,steel);

  // Lens behind a dark window, IR illumination, and video status light.
  box(0,-.129,1.527,.278,.008,.115,black);
  function disc(y,z,r,d,colour){
    for(let i=-3;i<=3;i++){
      const width=2*r*Math.sqrt(1-(i/3.5)**2);
      box(0,y,z+i*2*r/7,width,d,2*r/7,colour);
    }
  }
  disc(-.134,1.527,.049,.006,steel);
  disc(-.138,1.527,.038,.005,black);
  box(0,-.142,1.527,.027,.004,.029,'#356197');
  box(-.006,-.145,1.537,.013,.003,.011,ice);
  for(const side of sides)box(.092*side,-.135,1.526,.026,.006,.025,'#607c92');
  box(.126,-.135,1.579,.025,.005,.011,green);

  // Preview, speaker slots and a large illuminated, raised call key.
  box(0,-.129,1.371,.268,.007,.171,graphite);
  box(0,-.134,1.371,.247,.005,.149,blue);
  box(0,-.138,1.395,.039,.004,.039,ice);
  box(0,-.138,1.346,.089,.004,.029,ice);
  for(let i=0;i<3;i++)box(0,-.131,1.24+i*.013,.172,.011,.006,'#8198a9');
  disc(-.132,1.138,.063,.011,ice);
  disc(-.140,1.138,.046,.009,blue);
  box(0,-.146,1.138,.041,.004,.011,edge);
  for(const side of sides)box(.018*side,-.146,1.131,.011,.004,.017,edge);
}
