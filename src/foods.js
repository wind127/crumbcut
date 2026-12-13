// Pastry illustrations. All drawing units are local to the 400-unit scoring surface.
(() => {
  'use strict';
  const tau = Math.PI * 2, cocoa = '#6a311d';
  const food = (id, zh, en, paint) => ({
    id, zh, en,
    draw(c,seed=1) {
      let state=2166136261;
      for (const k of id+seed) state=Math.imul(state^k.charCodeAt(0),16777619);
      const rnd=() => ((state=Math.imul(1664525,state)+1013904223)>>>0)/4294967296;
      const col=(g,a)=>{ a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v)); return g; };
      const radial=(x,y,r,...a)=>col(c.createRadialGradient(x,y,0,x,y,r),a);
      const linear=(x,y,u,v,...a)=>col(c.createLinearGradient(x,y,u,v),a);
      const put=(p,f,s,w=2)=>{
        if(typeof p==='string')p=new Path2D(p);
        if(f){c.fillStyle=f;c.fill(p,'evenodd');}
        if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p);}
        return p;
      };
      const line=(p,s,w)=>put(p,null,s,w);
      const dot=(x,y,a,b,f,t=0,s,w)=>{
        const p=new Path2D();p.ellipse(x,y,a,b,t,0,tau);return put(p,f,s,w);
      };
      const local=(x,y,r,k,fn)=>{
        c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);fn();c.restore();
      };
      const inlay=(p,fn)=>{c.save();c.clip(p,'evenodd');fn();c.restore();};
      function crumbs(p,n=200,size=2){
        inlay(p,()=>{
          for(let j=0;j<n;j++){
            const x=rnd()*390-195,y=rnd()*390-195,z=(.2+rnd()**3)*size,t=rnd()*tau;
            dot(x,y+z*.48,z*.91,z*.62,'#fffad985',t);
            dot(x,y,z,z*.68,j%3?'#96391755':'#b33f202d',t);
          }
        });
      }
      c.save();c.lineJoin=c.lineCap='round';
      try{paint({c,rnd,radial,linear,put,line,dot,local,inlay,crumbs});} finally {c.restore();}
    }
  });

  function cookie({rnd,radial,linear,put,line,dot,local,inlay,crumbs}){
    const edge=new Path2D(`M 34 -179
      C 30 -157 39 -136 62 -134 C 51 -113 67 -83 97 -89
      C 94 -61 113 -42 142 -55 Q 157 -29 181 -45
      Q 189 -38 186 -12 C 191 5 183 17 184 33 Q 181 57 171 69
      C 169 84 151 105 138 113 C 129 132 110 135 91 149
      Q 74 157 60 159 C 49 168 29 170 15 169 Q -2 175 -26 169
      Q -53 169 -70 157 C -90 154 -96 143 -112 134
      C -136 124 -146 99 -155 92 Q -172 74 -175 49
      C -183 35 -186 22 -183 7 Q -191 -12 -183 -34
      C -180 -55 -174 -73 -161 -89 C -157 -105 -142 -114 -134 -126
      Q -119 -146 -96 -153 C -84 -167 -53 -167 -42 -176
      C -16 -182 0 -177 9 -181 Q 20 -184 34 -179 Z`);
    local(0,12,0,1,()=>put(edge,linear(-168,0,169,0,'#c86723','#a64119','#bd561b'),cocoa,6));
    put(edge,radial(-20,-32,218,'#ffe199','#ffce6b','#fcb149','#d67523'),cocoa,5);
    inlay(edge,()=>{
      line(edge,'#ae471942',24);
      for(let i=0;i<98;i++){
        const x=rnd()*370-185,y=rnd()*370-185,r=6+rnd()*28;
        dot(x,y,r,r*.85,radial(x,y,r,i%2?'#fff2ae94':'#e8752366','#feba3b00'));
      }
      // Fine cracks along the soft centre and the crunchy bark.
      for(let i=0;i<24;i++)local(0,0,i*tau/24+rnd()*.17,1,()=>{
        local(155-rnd()*78,0,rnd()-.5,.4+rnd()*.6,()=>{
          line('M0 2L9 -4 16 1 27 -1 40 7','#fff7b699',3.6);
          line('M0 0L9 -6 16 -1 27 -3 40 5M16 -1L21 -10 29 -14','#b6511b94',2.3);
        });
      });
      line('M -160 -71 Q -141 -115 -96 -139 M -80 -150 Q -41 -169 -12 -166 M -172 13 Q -175 -14 -167 -43','#fff5bdc9',7);
      line('M28 -170Q23 -134 56 -129 M58 -101Q61 -80 91 -82 M97 -63Q109 -40 139 -49','#ffe799',4);
      line('M -3 162Q33 163 66 150 M 120 119 Q159 88 166 57','#d56b20',6);
      crumbs(edge,910,2.9);
      const chunks=[
        [-20,-139,-.3,.77],[-96,-110,.65,1.04],[2,-68,.32,1.06],
        [-144,-42,.4,.75],[-67,-25,-.58,.92],[61,-33,1.04,.74],[134,-11,.6,1.02],
        [-133,48,-.26,.95],[-52,79,.9,.82],[11,21,-.5,1.12],[84,65,.31,1.15],
        [-3,131,-.24,.83],[55,119,-.38,.53],[-93,100,.43,.54],[139,51,-.25,.49],
        [-57,-142,.32,.41],[-108,9,.51,.4],[43,81,-.4,.41],[38,-100,-.54,.47],
        [-47,24,.45,.35],[-29,-22,.76,.37],[-100,-66,1,.38],[-44,-95,0,.38],
        [7,71,.1,.45],[-62,125,0,.33],[97,12,-.6,.39]
      ];
      const chips=[
        'M-18 -7 Q-19 -18 -8 -18 L9 -16 Q17 -16 18 -7 L16 8Q14 17 2 16 L-12 14 Q-20 11 -18 -7Z',
        'M -17 -2 Q-16 -19 -1 -19 C10 -19 18 -4 17 5Q16 18 2 17L-10 15Q-21 14 -17 -2Z',
        'M-17 -11Q-12 -19 5 -16C18 -15 18 -6 16 7Q10 20 -4 16L-16 11Q-21 5 -17 -11Z'
      ];
      chunks.forEach(([x,y,t,k],i)=>local(x,y,t,k,()=>{
        const chip=chips[i%3];
        local(2,3,0,1.15,()=>put(chip,'#bf561e9e','#ffdd81',3));
        put(chip,linear(-11,-14,7,16,'#a25a36','#6b311f','#441f1b'),'#59271a',2.8);
        line('M-13 1Q-14 -11 -7 -12L-1 -12','#df9460',3.1);
        dot(5,-11,2.4,1.5,'#ffe1a7');
        line('M-6 11L3 12Q12 12 12 5','#33191a9e',2.6);
      }));
    });
    line(edge,cocoa,4);
  }
  function donut({rnd,radial,linear,put,line,dot,local,inlay,crumbs}){
    function ring(outer,inner,drips){
      const p=new Path2D();
      for(const r of [outer,inner]){
        for(let i=0;i<240;i++){
          const a=i*tau/240;
          const wave=drips?(r===outer?8:3)*Math.sin(a*10)+3*Math.sin(a*16+3)+2*Math.sin(a*7):1.5*Math.sin(a*7)+1.4*Math.sin(a*5);
          const x=(r+wave)*Math.cos(a),y=(r+wave)*Math.sin(a);
          if(i)p.lineTo(x,y);else p.moveTo(x,y);
        }
        p.closePath();
      }return p;
    }
    const dough=ring(183,44,false),icing=ring(163,57,true);
    local(0,9,0,1,()=>put(dough,'#b95622',cocoa,5));
    put(dough,radial(0,0,184,'#8c381c','#b4461e','#ffcf70','#ffc165','#d67827'),cocoa,4);
    crumbs(dough,640,1.9);
    local(1,6,0,1,()=>put(icing,'#ce542a','#a84924',3));
    put(icing,radial(7,4,174,'#ba2545','#da3660','#ff839b','#ffacc5','#ff829f','#ec426b'),'#98334d',3);
    inlay(icing,()=>{
      line(icing,'#da285f47',11);
      line('M-137 -26 Q-127 -97 -59 -123 M-37 -130Q-20 -135 2 -135 M94 -105Q118 -82 128 -57','#fff4e68f',12);
      line('M -123 -63 Q-104 -97 -74 -114 M-136 -18Q-141 -5 -139 1 M45 51Q16 77 -27 63','#fff9e9',5);
      line('M 65 119Q102 105 117 76 M 123 67 L127 60','#ffc9cd',7);
      const colors=['#43cabb','#fff7c0','#ffcb32','#753627','#fffaef','#f33c56','#8865b5'];
      for(let k=0;k<3;k++){
        const n=[16,21,26][k];
        for(let i=0;i<n;i++){
          const a=(i+rnd()*.47)*tau/n+.38*k,d=80+30*k+rnd()*10;
          local(d*Math.cos(a),d*Math.sin(a),rnd()*tau,.8+.3*rnd(),()=>{
            const color=colors[Math.floor(rnd()*colors.length)];
            line('M -6 2 L7 2','#a8365196',9);
            line('M-7 0 L6 0',color,7.5);
            line('M-6 -1.5 L3 -1.5','#ffffffb0',2);
          });
        }
      }
    });
  }
  function croissant({c,put,line,dot,local,inlay,crumbs,linear}){
    function fold(p,t,b,detail){
      const shape=put(p,linear(0,t,0,b,'#c16021','#f89928','#ffcd54','#ffc04b','#e97416','#ac4516'),cocoa,4.5);
      inlay(shape,()=>{
        line(shape,'#a13f1d60',14);
        crumbs(shape,700,1.6);
        for(let i=0;i<detail.length;i++){
          const path=detail[i];
          local(0,4,0,1,()=>line(path,'#ae451671',i?3.2:7));
          line(path,i?'#ffdd77':'#fff1aa',i?2.5:7);
        }
      });
    }
    // Mirror the pastry arms, then overlap the rolled centre.
    for(const k of [-1,1]){
      c.save();c.scale(k,1);
      const part=fold;
      part('M149 33Q168 82 90 131Q63 141 77 119Q101 92 90 43Z',55,136,['M134 76Q127 94 111 104','M94 94Q110 96 115 115']);
      part('M169 -30C196 8 179 68 149 95Q122 67 86 80Q67 75 69 41L97 -44Z',-31,97,['M162 1Q170 26 155 46','M89 66Q125 49 157 77','M89 56Q128 37 162 67']);
      part('M95 -104Q146 -105 180 -34Q191 -13 177 7Q132 -12 82 47Q61 56 44 25L44 -61Z',-106,48,['M121 -76Q147 -68 155 -41','M65 20Q117 -37 172 -9','M80 24Q131 -20 178 -2','M118 -89Q149 -84 163 -54']);
      part('M24 -113Q67 -148 109 -107Q136 -61 125 -33Q98 -24 80 3Q69 20 44 7L17 -25Z',-122,21,['M66 -106Q95 -116 105 -75','M71 -12Q95 -47 123 -46','M65 -22Q98 -58 126 -54']);
      c.restore();
    }
    fold('M-80 -111Q-80 -148 -10 -146C70 -151 92 -129 76 -89L54 -5Q50 17 23 10Q0 5 -27 11Q-54 19 -57 -8Z',-150,12,
      ['M-57 -104Q-49 -125 -8 -120','M-58 -25Q-6 -46 59 -25','M-54 -15Q6 -35 56 -15','M-50 -6Q2 -23 55 -6','M-60 -132Q6 -150 58 -129','M-31 -61Q7 -69 44 -62']);
    dot(12,-115,10,4,'#fff7bf',.17);
  }
  function cake({put,line,dot,inlay,local,linear,radial,crumbs}){
    const side=put('M -181 7 L 142 -84 Q 182 -17 163 78 Q 151 105 112 128 L-161 98Q-171 96 -172 80Z',
      linear(-162,80,165,40,'#ebb15c','#ffe399','#ffc775','#f89e48'),cocoa,5);
    inlay(side,()=>{
      crumbs(side,2200,2.4);
      put('M-185 37L120 65Q168 41 178 -6L171 42Q168 72 119 99L-180 71Z',
        linear(0,53,0,92,'#f7cfb8','#fffbe0','#ffebb9'),'#bd6545',2);
      for(let i=0;i<5;i++)local(-143+i*57,71+i*5,.085,1,()=>{
        put('M-23 2 C -20 -29 -10 -34 0 -34 Q 15 -33 23 1 Z',radial(0,-6,25,'#fff4cd','#ff9476','#ea3747'),'#bd313d',1.5);
        put('M-5 0Q-12 -11 0 -26Q12 -11 6 1Z','#fff4d6b8');
        for(let x=-2;x<=2;x++)dot(x*7.5,-13+Math.abs(x)*3,1,2.2,'#fff4a0',x*.33);
      });
      line('M-177 84L112 114Q137 109 162 83','#cf773392',5);
      line('M-157 77L105 103','#fff0b5',3);
      put('M-182 4L154 -74Q191 -6 140 34Q109 76 76 48Q56 42 43 51Q31 72 12 45L-44 40Q-59 63 -71 37L-183 26Z','#dc89469c');
    });
    put('M-180 1Q-139 -32 74 -116C112 -125 165 -65 171 -24Q175 -3 166 18Q162 47 134 49Q115 70 86 47Q69 52 54 44Q40 40 36 49C32 66 12 60 12 46Q7 40 -6 39L-37 37Q-48 32 -52 47Q-62 62 -71 38Q-74 33 -89 33L-164 26Q-185 26 -180 1Z',
      linear(0,0,0,52,'#fff5d3','#ffe4bd','#f7c49c'),'#8d472d',3.5);
    put('M-179 0Q-136 -34 78 -119Q116 -120 153 -63Q192 -1 115 34L-166 13Q-186 12 -179 0Z',
      linear(52,-114,29,37,'#ffe4bb','#fffdec','#fff8dd'),'#985734',3);
    line('M-163 4L54 -87M91 23L116 25Q139 16 151 0','#fff',6);
    function cream(x,y,s){
      local(x,y,0,s,()=>{
        put('M-29 4Q-38 -4 -28 -12Q-31 -20 -19 -26Q-7 -31 -5 -43Q4 -45 15 -32Q25 -29 23 -22Q31 -19 31 -7Q40 6 23 12Q14 21 0 16Q-19 22 -29 4Z',
         linear(-20,-36,19,10,'#fff6d9','#fffef6','#ffdfb5'),'#bd7348',2.6);
        line('M-27 4Q-31 -4 -9 -9Q15 -14 11 -34M-14 14Q-14 5 9 -1Q23 -6 23 -22M-27 -13Q0 -21 3 -37','#e6ae81',2.6);
        line('M-16 -13Q1 -17 4 -23M-4 5Q18 -1 19 -7','#fff',4);
      });
    }
    cream(103,-82,.84);cream(128,-47,.93);cream(111,-11,1);
    cream(-118,-6,.69);cream(-70,-24,.83);
    dot(21,-38,73,26,'#c679574d');
    // A glossy whole strawberry, seeds follow the taper of the fruit.
    local(16,-93,-.28,1,()=>{
      put('M-55 -30C-42 -59 -1 -48 4 -42C32 -57 67 -38 60 -3C56 24 19 69 0 69Q-13 70 -39 37Q-70 -1 -55 -30Z',
        radial(-22,-23,96,'#ff9380','#ff514c','#eb243a','#b51c32'),'#8f3229',4);
      line('M-37 -24Q-51 -15 -42 4M-39 12L-36 17','#fff7d8',6);
      for(let i=0;i<5;i++){
        const n=[5,6,5,4,3][i];
        for(let j=0;j<n;j++){
          const f=j-(n-1)/2,x=f*17.5,y=i*17-20-Math.abs(f)*2.2;
          if(x<-34&&y<14)continue;
          dot(x+1,y-1,3.7,5.3,'#bd163cbd',f*.23);
          dot(x,y+1,2.4,3.4,'#ffdb87',f*.23);
        }
      }
      line('M37 20Q20 51 5 53','#ff6e57',3);
      put('M-4 -47Q-11 -63 -7 -72L0 -73Q-4 -56 6 -48Z','#82aa43','#446932',3);
      put('M-3 -47Q-30 -72 -53 -57Q-32 -48 -29 -41Q-50 -43 -63 -25Q-30 -25 -15 -33Q-21 -20 -15 -5Q5 -16 9 -34Q18 -24 41 -23Q40 -39 25 -43Q40 -48 50 -46Q33 -67 9 -53Z',
        linear(0,-62,0,-9,'#bde667','#81b341','#4e8f32'),'#456825',3);
      line('M-3 -40Q-6 -28 -12 -21M-11 -42L-36 -52M0 -42L28 -34','#d5f87c',3);
    });
    cream(64,-14,.65);
  }
  function taiyaki({put,line,dot,local,linear,radial,inlay,crumbs}){
    const shape=new Path2D(`M -181 -15 Q-161 -76 -64 -94
      Q-53 -127 -25 -127Q7 -130 30 -117Q61 -112 57 -82
      Q86 -70 108 -47Q133 -86 161 -87Q181 -85 173 -63Q165 -27 147 -5
      Q174 12 179 47Q186 77 159 73Q124 68 106 43Q99 62 68 73
      Q89 96 65 109Q11 124 -3 92Q-110 112 -171 39
      Q-200 25 -179 10Q-199 -2 -181 -15Z`);
    local(0,9,0,1,()=>put(shape,'#a44419',cocoa,5));
    put(shape,linear(-29,-117,9,100,'#f39023','#ffdc73','#ffc24b','#ed8021','#cc6419'),cocoa,5);
    inlay(shape,()=>{
      line(shape,'#a4451955',14);
      crumbs(shape,1200,2.1);
    });
    function ridge(path,w=6){
      local(0,3,0,1,()=>line(path,'#ffe488',w+2));
      line(path,'#bb581c',w);
      line(path,'#9e4018',w*.52);
    }
    ridge('M-58 -89Q-5 -101 53 -79M53 75Q28 87 1 89M111 -35Q128 -9 109 32',5);
    ridge('M-35 -98L-29 -112M-15 -101L-9 -115M6 -99L11 -113M27 -94L32 -105M31 90L41 101M49 84L59 96',4);
    ridge('M128 -36L155 -65M133 -24L150 -42M134 9L157 27M131 23L159 48M124 33L138 49',4.8);
    // A stamped fan of scales echoing a waffle iron.
    for(let i=4;i>=0;i--){
      const ns=[3,4,3,2,1][i];
      for(let j=0;j<ns;j++)local(-35+i*29, -5+(j-(ns-1)/2)*38,0,1,()=>{
        put('M-8 -20Q37 -19 34 0Q33 20 -8 20Z',
          radial(5,-9,38,'#ffdf76','#f9a92b','#d47320'));
        ridge('M-8 -20Q33 -20 34 -1Q34 20 -8 20',4.3);
        line('M15 -10Q25 -8 24 -2','#ffe99b',3);
      });
    }
    put('M-43 -85Q17 -18 -46 87Q-140 76 -179 16Q-176 -60 -43 -85Z',
      radial(-109,-49,121,'#ffe497','#ffcd58','#efa334','#e98224'));
    ridge('M -56 -85 C -20 -61 -19 40 -49 81',7);
    line('M -159 -27Q -127 -70 -72 -76 M-34 -80Q4 -84 31 -76','#fff2a3',6);
    dot(-106,-19,34,34,'#fff2a3');
    dot(-106,-22,33,33,radial(-114,-35,39,'#fff7b3','#ffe481','#ffb93b'),0,'#ad4e1e',5);
    dot(-106,-21,19,20,linear(-104,-37,-106,3,'#8b431f','#572c1e'));
    dot(-113,-29,6.8,6.8,'#fff9cf');dot(-99,-16,3.1,3.1,'#ffbd61');
    ridge('M-179 10Q-146 15 -141 4',5);
    line('M-113 29L-117 39M-100 30L-105 41M-87 32L-93 42','#df6725',4);
    put('M-35 5Q-4 3 21 25Q42 49 14 60Q-27 72 -47 27Q-50 13 -35 5Z',
      linear(-2,7,0,62,'#ffdb65','#fca22e','#ca651d'),'#a84717',4);
    ridge('M-26 18Q-13 16 11 33M-26 30Q-14 44 11 46',4);
    line('M-38 12Q-25 5 -1 17','#fff09e',3.7);
  }
  function pizza({rnd,put,dot,line,local,inlay,linear,radial,crumbs}){
    const base=new Path2D('M-158 -90Q-171 -104 -134 -125Q3 -192 139 -123Q169 -111 152 -84L17 158Q7 177 -8 162Z');
    local(0,9,0,1,()=>put(base,'#bf531b',cocoa,5));
    put(base,'#f58a30',cocoa,5);
    put('M-149 -89Q-5 -160 148 -89L16 156Q6 171 -4 151Z','#ca4025','#a53b1e',3);
    const cheese=put(`M-146 -84Q-85 -132 0 -126Q117 -116 146 -88
      Q142 -68 127 -54Q119 -34 113 -21L111 26Q104 44 98 26L98 4
      L78 42Q71 57 67 57L41 106Q40 116 29 121Q19 134 17 155
      Q18 187 7 188Q-3 191 -2 173L-3 153Q-14 141 -13 130L-42 86
      Q-53 78 -51 68L-79 22L-82 47Q-90 63 -95 48L-96 -4
      Q-112 -14 -116 -35L-139 -63Q-153 -67 -146 -84Z`,
      linear(-37,-125,72,150,'#f7a212','#ffd74c','#fff387','#ffd444','#ffbc17'),'#af5019',3.4);
    inlay(cheese,()=>{
      line(cheese,'#f28521aa',11);
      for(let i=0;i<80;i++){
        const x=rnd()*290-145,y=rnd()*280-131,r=3+rnd()*12;
        dot(x,y,r*1.1,r*.7,i%2?'#fffebe9e':'#f2882175',rnd()*tau);
      }
      line('M-88 3L-89 39M5 145L5 172M105 0L105 21M-47 53L-17 106M69 36L49 73','#fff9ab',4);
      for(const [x,y,s,t] of [[-83,-52,1,.4],[7,-76,1.1,1],[80,-38,.97,-.35],[-15,0,1.03,.3],[49,43,.8,-.4],[-8,94,.81,.7],[-67,9,.6,1.4]]){
        local(x,y,t,s,()=>{
          dot(1,4,33,32,'#e87a19');
          dot(0,0,32,31,radial(-6,-8,41,'#ff7850','#f04926','#ac261a'),0,'#a93317',2.8);
          for(let a=0;a<14;a++){
            const d=rnd()*20,t=rnd()*tau,r=rnd()*2+1.5;
            dot(Math.cos(t)*d,Math.sin(t)*d,r,r*.83,a%2?'#b6231e99':'#ffb16a');
          }
          line('M -24 -9 Q -19 -22 -5 -24 M 3 -24 L 7 -23','#ffaf73',3.7);
        });
      }
      for(const [x,y,t,s] of [[-45,-77,-1.7,.91],[53,-12,.32,1],[-33,49,1.47,.81],[17,67,-.23,.5],[-62,-7,-1.9,.56],[90,-85,-1.3,.72]]){
        local(x,y,t,s,()=>{
          put('M -18 8Q -21 -19 23 -13Q21 15 -18 8Z',linear(0,-11,2,10,'#afdc46','#589231'),'#406425',2.6);
          line('M-18 7 Q-6 -2 12 -7','#e9f18b',2.7);
        });
      }
      crumbs(cheese,290,1.9);
    });
    const crust=put(`M-162 -90Q-164 -111 -140 -116Q-123 -141 -92 -141
      Q-77 -159 -38 -156Q-20 -169 15 -161 Q37 -164 50 -154Q86 -155 106 -137
      Q132 -134 144 -118Q161 -115 161 -95C160 -68 135 -60 117 -71
      Q92 -70 78 -87Q48 -84 33 -100Q-3 -93 -20 -102
      Q-58 -94 -67 -95Q-86 -78 -110 -80Q-144 -56 -162 -90Z`,
      linear(-4,-163,-2,-76,'#b65321','#ef8f2a','#ffce5e','#fb9f35','#b54f17'),cocoa,4.8);
    crumbs(crust,1600,2.9);
    line('M-144 -99 Q-103 -135 -78 -127 M -53 -134Q-10 -150 19 -140M96 -113Q133 -105 139 -91','#ffe798',6);
    line('M-122 -114Q-125 -102 -120 -100M-77 -144Q-88 -134 -81 -119M-29 -154Q-36 -140 -31 -132M49 -152Q41 -142 45 -129M101 -131Q91 -127 92 -117','#b34d1b',3.1);
  }
  window.Bakery=[
    food('cookie','巧克力曲奇','Choc chip',cookie),
    food('donut','草莓甜甜圈','Strawberry donut',donut),
    food('croissant','牛角包','Croissant',croissant),
    food('cake','草莓奶油蛋糕','Strawberry cake',cake),
    food('taiyaki','鲷鱼烧','Taiyaki',taiyaki),
    food('pizza','芝士披萨','Cheese pizza',pizza)
  ];
})();
