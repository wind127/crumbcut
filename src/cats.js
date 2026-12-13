// Crumb Cut • two little diners, drawn around the bridge of the nose.
(() => {
  'use strict';
  const paths = new Map();
  function path(d) {
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  }
  const ink = '#432827', milk = '#fff9eb';
  const colors = [
    {top:'#ffcf74', mid:'#ffa448', base:'#e07637', mark:'#d8642b', light:'#ffe597', line:'#ad512e'},
    {top:'#767681', mid:'#4f4d5a', base:'#3d3541', light:'#9999a0', line:'#3e3038'}
  ];
  const head = 'M-73 -24 C-63 -50 -34 -60 -4 -60 C34 -61 62 -49 74 -22 Q80 -11 82 -2 L87 -4 Q88 4 85 8 L90 8 Q89 16 86 19 C87 51 52 64 2 65 C-47 65 -84 53 -86 21 Q-90 16 -90 10 L-85 10 Q-89 4 -88 -2 L-82 0 Q-80 -11 -73 -24Z';
  const ear = 'M24 -47 C34 -61 57 -87 70 -85 C81 -83 81 -42 75 -16 Q61 -47 24 -47Z';
  const sole = 'M-19 12 C-25 8 -22 -8 -15 -14 Q-8 -21 3 -19 C16 -19 25 -7 22 7 Q21 14 15 15 Q10 18 4 16 Q-4 19 -10 16 Q-15 16 -19 12Z';

  window.paintCat = function paintCat(c, side, mood = 'idle', t = 0) {
    const black = !!side, p = colors[+black];
    const aim = mood === 'aim', joy = mood === 'win', sad = mood === 'lose', star = mood === 'perfect';
    const phase = t + (black ? 1.27 : 0), breath = Math.sin(phase*3.1);
    const happy = joy || star;
    const grad = (a, b, d, e, ...stops) => {
      const g = c.createLinearGradient(a,b,d,e);
      stops.forEach((s,i) => g.addColorStop(i/(stops.length-1),s));
      return g;
    };
    const shade = (y1,y2,...stops) => grad(0,y1,0,y2,...stops);
    function paint(shape, color, edge, width) {
      if (color) {c.fillStyle=color; c.fill(shape);}
      if (edge) {c.strokeStyle=edge; c.lineWidth=width; c.stroke(shape);}
    }
    const draw = (d, color, edge, width = 3.8) => paint(path(d),color,edge,width);
    const line = (d, width = 3.4, color = ink) => draw(d,null,color,width);
    function oval(x,y,a,b,color,edge,width=2,angle=0) {
      const o = new Path2D();
      o.ellipse(x,y,a,b,angle,0,Math.PI*2);
      paint(o,color,edge,width);
    }
    function both(fun) {
      for (const s of [-1,1]) {
        c.save(); c.scale(s,1); fun(s); c.restore();
      }
    }
    c.save();
    c.lineJoin='round'; c.lineCap='round';
    c.save();
    c.translate(0, (happy ? -2.8*Math.abs(Math.sin(t*6)) : sad ? 2.3 : aim ? 1 : 0)+breath*0.75);
    c.rotate((black?1:-1)*(sad?-.045:aim?.02:happy?.025:.012));
    // Soft ear cartilage and the little cream curls inside.
    both(s => {
      c.translate(53,-41);
      const flick = Math.max(0, Math.sin(phase*2.35+s*1.9)-.93);
      c.rotate(flick*1.5+(sad?.32:aim?-.053:star?-.08:0));
      c.translate(-53,41);
      draw(ear,shade(-85,-31,p.top,p.mid,p.base),ink,4.6);
      draw('M40 -52 Q59 -76 69 -75 Q74 -73 71 -30Z',shade(-75,-36,'#e6756c','#ffb29c','#ffd6ad'),p.line,2.8);
      draw('M53 -44 Q53 -53 62 -58 L62 -50 Q68 -56 73 -53 L69 -44 Q74 -46 76 -42 L71 -27Z',black?'#ebe4dc':'#fff0cb');
      line('M42 -63 Q58 -81 68 -81',2.8,p.light);
    });
    // Broad cheeks, with a single silhouette for all the markings.
    const fur = grad(-13,-57,6,57,p.top,p.mid,p.base);
    draw(head,fur);
    c.save(); c.clip(path(head));
    draw('M-99 31 Q-72 23 -66 0 Q-60 -32 -36 -46 Q-16 -58 11 -58 C-60 -75 -102 -31 -99 31Z','#fff6d129');
    draw('M-96 11 C-81 59 -23 57 11 57 Q74 54 89 14 L95 75 L-98 75Z','#611b292b');
    if (black) {
      // A lopsided tuxedo blaze and a single charcoal ear-side patch.
      draw('M-84 -45 Q-44 -54 -26 -38 C-6 -23 -16 15 -27 26 L-83 44Z','#30273652');
      draw('M15 -53 Q27 -43 30 -35 C34 -27 44 -26 44 -34 Q43 -43 34 -51Z','#b3b1b92e');
      draw('M-88 22 C-64 17 -56 36 -32 29 C-11 24 -13 3 -8 -8 C-4 -18 -2 -31 5 -30 C10 -29 9 -16 13 -4 C18 13 16 25 33 30 C55 35 75 22 92 19 L93 75 H-91Z',shade(-29,67,'#fffef8',milk,'#f4dfcf'));
    } else {
      both(() => {
        draw('M15 -61 Q23 -45 28 -42 Q33 -39 35 -45 Q36 -50 31 -57Z',p.mark);
        draw('M78 -27 Q57 -20 59 -14 Q60 -9 81 -14Z M85 -7 Q69 -5 67 1 Q65 5 86 4Z',p.mark);
      });
      draw('M-9 -61 Q-7 -34 0 -34 Q7 -34 9 -61Z',p.mark);
      draw('M-93 22 C-75 4 -48 10 -35 17 Q-15 29 -10 4 Q-6 -13 0 -15 Q7 -15 11 4 Q17 28 34 18 Q76 -1 93 22 L92 76 H-95Z',shade(-16,65,'#fffef8',milk,'#f7dfbf'));
    }
    draw('M-89 22 C-74 55 -23 58 0 57 C32 57 75 51 90 19 V72 H-90Z','#bb714d22');
    c.restore();
    line(head,4.6);
    // Very short tapered whiskers keep the silhouette legible on small screens.
    both(() => {
      line('M65 20 Q79 14 94 14 M64 27 Q81 27 92 33',3.3);
      oval(52,23,13,7,black?'#ff8f86':'#ff9680');
      oval(53,24,9,5,'#f863632b');
      line('M47 24 l2 -4 M53 25 l2 -4 M59 24 l1 -3',1.9,'#ffe2c7');
      oval(22,26,1.5,1.35,'#ae725c');
      oval(26,29,1.25,1.15,'#ae725c');
      oval(21,31,1.1,1.1,'#ae725c');
    });
    // The pupils look at the other diner. Keep the glints lit from the same side.
    const blink = Math.max(0,1-Math.abs(((phase+1.4)%4.35)-3.6)/.104);
    const brow = black ? '#ffecd1' : '#8c4228';
    both(s => {
      const glance = s*(black?-1:1);
      c.translate(32+glance*(aim?3:2),2);
      if(sad) line('M-11 -27 Q-4 -19 6 -21',4.6,brow);
      else if(aim) line('M-11 -15 Q0 -15 8 -22',4.6,brow);
      else line('M-8 -23 Q-2 -28 6 -25',4.2,brow);
      if (joy) {
        const lash = black ? '#fff3d8' : ink;
        line('M-12 5 C-10 -7 6 -11 13 2',6.1,lash);
        line('M12 0 L17 -3',3.9,lash);
        return;
      }
      const rx = sad?16:star?16:aim?13.8:13, ry=sad?17.8:star?18:aim?13.2:15;
      if (aim) c.translate(-1.8,2.3);
      if (!happy&&!sad) c.scale(1,Math.max(.075,1-blink));
      if (black) oval(0,0,rx+2.8,ry+2.8,'#fff2cc');
      oval(0,0,rx,ry,shade(-ry,ry,'#301e25','#4a2b29',black?'#bd8b4d':'#ac622e'),'#351d23',2.8);
      oval(glance*2.5,1,rx-2.7,ry-2.8,'#281923');
      if (star) {
        c.rotate(.14*Math.sin(phase*5));
        draw('M-3 -8 Q0 -17 3 -8 L5 -5 L10 -4 Q15 -3 10 1 L7 4 L8 10 Q8 15 3 11 L0 9 L-5 12 Q-10 15 -8 8 L-7 4 L-11 0 Q-16 -4 -9 -5 L-5 -5Z',shade(-13,13,'#fff9ac','#ffdb4b','#ff9836'),'#fff4b7',1.7);
        oval(0,-3,2.8,2,'#fffce3');
      } else {
        c.scale(s,1);
        const shift = black?-2:2;
        oval(-3.8+shift,-5,sad?5.7:4.8,sad?5.2:4.2,'#fffdf1');
        oval(4.5+shift,-8,1.9,1.7,'#fffdf1');
        oval(4.5+shift,6,2.35,2.35,'#ffeebc');
        if (sad) {
          draw('M-14 6 Q-9 11 -2 8 Q6 5 14 8 Q10 17 0 17 Q-11 17 -14 6Z',shade(6,17,'#76bedd','#dbfaff'));
          line('M-12 7 Q-6 11 0 8 Q7 6 12 8',1.8,'#f5ffff');
          c.scale(s,1);
          c.translate(8,13+Math.sin(t*4+s)*1.4);
          draw('M1 -1 Q3 -4 5 0 C8 6 10 11 4 13 C-2 14 -4 9 1 -1Z','#99def0','#4e656e',1.8);
          oval(3,8,1.6,2.5,'white');
        }
      }
    });
    // Nose, muzzle and reactions.
    c.translate((black?-1:1)*1.5,aim?2:0);
    if(happy) {
      draw('M-14 23 Q-8 30 0 21 Q8 30 14 23 Q12 44 0 44 Q-12 44 -14 23Z','#74343b',ink,3.8);
      draw('M-9 34 Q-2 28 9 34 Q6 42 0 42 Q-6 42 -9 34Z','#ff8c85');
      line('M0 16 L0 21',3.3);
    } else if(sad) {
      line('M0 18 L0 23 M-8 29 Q0 19 8 29',3.2);
    } else {
      line('M0 16 L0 20 M-14 22 Q-9 31 0 20 Q9 31 14 22',3.3);
    }
    draw('M-5 12 Q0 10 5 12 Q9 13 5 17 Q0 22 -5 17 Q-9 13 -5 12Z','#ee8680',ink,2.9);
    oval(-1.8,13.7,2,.95,'#ffd3bc');
    c.restore();
    // Two soft paws. A little independent lift keeps the excited pose lively.
    both(s => {
      const lift = happy ? 4.4+4.2*Math.sin(8*t+s*1.7) : sad?3:aim?1.5:0;
      c.translate(sad?36:46,68-lift);
      c.rotate(-.11+lift*.018);
      draw(sole,shade(-20,17,'#fffefa',milk,'#f3d7bf'),ink,4.2);
      draw('M-19 5 Q-14 14 -8 12 Q0 15 7 12 Q15 14 20 6 Q19 16 6 14 Q-4 17 -10 14 Q-18 14 -19 5Z','#c9846530');
      line('M-9 14 Q-11 10 -9 6 M5 15 Q3 10 5 6',2.9,'#865346');
      oval(-8,-11,5,2.3,'#fff',null,0,-.4);
    });
    c.restore();
  };
})();
