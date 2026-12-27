const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./diamond-B0oeGnKT.js","./index-B2srJ0_d.js","./rolldown-runtime-BLXQ4ufn.js","./index-Dvpkw9YL.css","./FullNameTitle-dMXsmjmE.js","./FullNameTitle-DmS8-xz2.css","./gpu-17ED_Soo.js","./model-B7XqpGmt.js","./WalletAppIcon-B0HALhhr.js","./useTimeout-DIfLQZeO.js","./Modal-8N-T_5KB.js","./Modal-Br4d8sYx.css","./WalletAppIcon-DFfXB7SE.css"])))=>i.map(i=>d[i]);
import{$O as e,Ca as t,Fg as n,Hi as r,Iu as i,Lu as a,QO as o,Ud as s,Za as c,ak as l,aw as u,c as d,da as f,gD as p,jk as m,kh as h,lk as g,m as _,mk as v,ok as y,s as b,sk as x,vk as S,xk as C,yD as w,yd as ee,yk as T}from"./index-B2srJ0_d.js";import{l as E}from"./FullNameTitle-dMXsmjmE.js";import{t as te}from"./ListItem-DWKywpm0.js";import{b as ne,v as D}from"./Modal-8N-T_5KB.js";import{T as re}from"./WalletAppIcon-B0HALhhr.js";var O=p(`#0098EA`),k={blue:O,blueGradient:[p(`#0158AF`),p(`#67D0FF`)],purple:p(`#966FFE`),purpleGradient:[p(`#6B93FF`),p(`#E46ACE`)],gold:p(`#FFBF0A`),goldGradient:[p(`#FDEB32`),p(`#D75902`)]},ie={particleCount:5,distanceLimit:1,fadeInTime:.05,minLifetime:3,maxLifetime:3,maxStartTimeDelay:0,selfDestroyTime:3,minSpawnRadius:5,maxSpawnRadius:50},A={width:350,height:230,particleCount:100,color:O,speed:18,baseSize:6,minSpawnRadius:35,maxSpawnRadius:70,distanceLimit:.7,fadeInTime:.25,fadeOutTime:1,minLifetime:4,maxLifetime:6,maxStartTimeDelay:3,edgeFadeZone:50,centerShift:[0,0],accelerationFactor:3,selfDestroyTime:0},ae=.67,oe=1.33,se=2.2,j=new Map;function M(e,t){let n=j.get(e);return n||(n=ce(e),j.set(e,n)),n.addSystem(t)}function ce(e){let n=e.getContext(`webgl`,{alpha:!0,antialias:!1,preserveDrawingBuffer:!1});if(!n)throw Error(`WebGL not supported`);let r=N(n,n.VERTEX_SHADER,le),i=N(n,n.FRAGMENT_SHADER,ue);if(!r||!i)throw Error(`Failed to create shaders`);let a=P(n,r,i);if(!a)throw Error(`Failed to create shader program`);let o=window.devicePixelRatio||1,s=new Map,c={attributes:{startPosition:n.getAttribLocation(a,`a_startPosition`),velocity:n.getAttribLocation(a,`a_velocity`),startTime:n.getAttribLocation(a,`a_startTime`),lifetime:n.getAttribLocation(a,`a_lifetime`),size:n.getAttribLocation(a,`a_size`),baseOpacity:n.getAttribLocation(a,`a_baseOpacity`),color:n.getAttribLocation(a,`a_color`)},uniforms:{resolution:n.getUniformLocation(a,`u_resolution`),time:n.getUniformLocation(a,`u_time`),canvasWidth:n.getUniformLocation(a,`u_canvasWidth`),canvasHeight:n.getUniformLocation(a,`u_canvasHeight`),accelerationFactor:n.getUniformLocation(a,`u_accelerationFactor`),fadeInTime:n.getUniformLocation(a,`u_fadeInTime`),fadeOutTime:n.getUniformLocation(a,`u_fadeOutTime`),edgeFadeZone:n.getUniformLocation(a,`u_edgeFadeZone`),rotationMatrices:n.getUniformLocation(a,`u_rotationMatrices`),spawnCenter:n.getUniformLocation(a,`u_spawnCenter`)}},l,u;function d(e){let t=new F(e.seed),{config:r}=e,i=new Float32Array(r.particleCount*2),a=new Float32Array(r.particleCount*2),s=new Float32Array(r.particleCount),c=new Float32Array(r.particleCount),l=new Float32Array(r.particleCount),u=new Float32Array(r.particleCount),d=new Float32Array(r.particleCount*3);for(let n=0;n<r.particleCount;n++){let f=t.next()*Math.PI*2,p=t.nextBetween(r.minSpawnRadius,r.maxSpawnRadius),m=Math.cos(f),h=Math.sin(f),g=e.centerX+m*p,_=e.centerY+h*p;i[n*2]=g*o,i[n*2+1]=_*o,c[n]=t.nextBetween(r.minLifetime,r.maxLifetime),s[n]=t.next()*r.maxStartTimeDelay;let v=t.nextBetween(e.avgDistance*r.distanceLimit*.5,e.avgDistance*r.distanceLimit)/c[n]*o;a[n*2]=m*v,a[n*2+1]=h*v;let y=t.next();y<.3?l[n]=r.baseSize*ae*o:y<.7?l[n]=r.baseSize*oe*o:l[n]=r.baseSize*se*o,u[n]=t.nextBetween(.3,.8);let[b,x,S]=R(r.color,t).coords;d[n*3]=b||0,d[n*3+1]=x||0,d[n*3+2]=S||0}n.bindBuffer(n.ARRAY_BUFFER,e.buffers.startPosition),n.bufferData(n.ARRAY_BUFFER,i,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.velocity),n.bufferData(n.ARRAY_BUFFER,a,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.startTime),n.bufferData(n.ARRAY_BUFFER,s,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.lifetime),n.bufferData(n.ARRAY_BUFFER,c,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.size),n.bufferData(n.ARRAY_BUFFER,l,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.baseOpacity),n.bufferData(n.ARRAY_BUFFER,u,n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,e.buffers.color),n.bufferData(n.ARRAY_BUFFER,d,n.STATIC_DRAW)}function f(){let t=0,r=0;s.forEach(e=>{t=Math.max(t,e.config.width),r=Math.max(r,e.config.height)}),s.size===0&&(t=A.width,r=A.height),(e.width!==t*o||e.height!==r*o)&&(e.width=t*o,e.height=r*o,e.style.width=t+`px`,e.style.height=r+`px`),n.viewport(0,0,e.width,e.height)}function p(){n.useProgram(a),n.uniform2f(c.uniforms.resolution,e.width,e.height),n.uniformMatrix2fv(c.uniforms.rotationMatrices,!1,L()),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.clearColor(0,0,0,0)}function m(e){l&&=(n.clear(n.COLOR_BUFFER_BIT),s.forEach(t=>{let r=(e-t.startTime)/1e3;n.uniform1f(c.uniforms.time,r),n.uniform1f(c.uniforms.canvasWidth,t.config.width*o),n.uniform1f(c.uniforms.canvasHeight,t.config.height*o),n.uniform1f(c.uniforms.accelerationFactor,t.config.accelerationFactor),n.uniform1f(c.uniforms.fadeInTime,t.config.fadeInTime),n.uniform1f(c.uniforms.fadeOutTime,t.config.fadeOutTime),n.uniform1f(c.uniforms.edgeFadeZone,t.config.edgeFadeZone*o),n.uniform2f(c.uniforms.spawnCenter,t.centerX*o,t.centerY*o),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.startPosition),n.enableVertexAttribArray(c.attributes.startPosition),n.vertexAttribPointer(c.attributes.startPosition,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.velocity),n.enableVertexAttribArray(c.attributes.velocity),n.vertexAttribPointer(c.attributes.velocity,2,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.startTime),n.enableVertexAttribArray(c.attributes.startTime),n.vertexAttribPointer(c.attributes.startTime,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.lifetime),n.enableVertexAttribArray(c.attributes.lifetime),n.vertexAttribPointer(c.attributes.lifetime,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.size),n.enableVertexAttribArray(c.attributes.size),n.vertexAttribPointer(c.attributes.size,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.baseOpacity),n.enableVertexAttribArray(c.attributes.baseOpacity),n.vertexAttribPointer(c.attributes.baseOpacity,1,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,t.buffers.color),n.enableVertexAttribArray(c.attributes.color),n.vertexAttribPointer(c.attributes.color,3,n.FLOAT,!1,0,0),n.drawArrays(n.POINTS,0,t.config.particleCount)}),requestAnimationFrame(m))}function h(e){let r=g(),i={...A,...e},a={id:r,config:i,buffers:{startPosition:n.createBuffer(),velocity:n.createBuffer(),startTime:n.createBuffer(),lifetime:n.createBuffer(),size:n.createBuffer(),baseOpacity:n.createBuffer(),color:n.createBuffer()},startTime:performance.now(),seed:Math.floor(Math.random()*1e6),centerX:i.width/2+i.centerShift[0],centerY:i.height/2+i.centerShift[1],avgDistance:(i.width/2+i.height/2)/2};return s.set(r,a),d(a),f(),i.selfDestroyTime&&(a.selfDestroyTimeout=window.setTimeout(()=>{_(r)},i.selfDestroyTime*1e3)),s.size===1&&(p(),u=t.subscribe(()=>{let e=!t();e&&!l?l=requestAnimationFrame(m):!e&&l&&(cancelAnimationFrame(l),l=void 0)}),l=requestAnimationFrame(m)),()=>_(r)}function _(e){let t=s.get(e);t&&(t.selfDestroyTimeout&&clearTimeout(t.selfDestroyTimeout),Object.values(t.buffers).forEach(e=>{e&&n.deleteBuffer(e)}),s.delete(e),s.size===0&&v())}function v(){l!==void 0&&(cancelAnimationFrame(l),l=void 0),u?.(),s.clear(),n.deleteProgram(a),n.deleteShader(r),n.deleteShader(i),j.delete(e)}return{addSystem:h}}var le=`
    attribute vec2 a_startPosition;
    attribute vec2 a_velocity;
    attribute float a_startTime;
    attribute float a_lifetime;
    attribute float a_size;
    attribute float a_baseOpacity;
    attribute vec3 a_color;

    uniform vec2 u_resolution;
    uniform float u_time;
    uniform float u_canvasWidth;
    uniform float u_canvasHeight;
    uniform float u_accelerationFactor;
    uniform float u_fadeInTime;
    uniform float u_fadeOutTime;
    uniform float u_edgeFadeZone;
    uniform mat2 u_rotationMatrices[18];
    uniform vec2 u_spawnCenter;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        float totalAge = u_time - a_startTime;
        float age = mod(totalAge, a_lifetime);

        // For the initial animation, fade in all particles
        float globalFadeIn = min(u_time / u_fadeInTime, 1.0);

        float lifeRatio = age / a_lifetime;

        // Calculate rotation based on completed lifecycles
        float lifecycleCount = floor(totalAge / a_lifetime);
        int rotationIndex = int(mod(lifecycleCount, 18.0));

        // Get rotation matrix
        mat2 rotationMatrix = u_rotationMatrices[rotationIndex];

        // Rotate start position around spawn center
        vec2 startOffset = a_startPosition - u_spawnCenter;
        vec2 rotatedStartOffset = rotationMatrix * startOffset;
        vec2 rotatedStartPosition = u_spawnCenter + rotatedStartOffset;

        // Apply rotation matrix to velocity
        vec2 rotatedVelocity = rotationMatrix * a_velocity;

        // Apply shoot-out effect: fast initial speed that slows down
        float speedMultiplier = 1.0 + u_accelerationFactor * exp(-3.0 * lifeRatio);

        vec2 position = rotatedStartPosition + rotatedVelocity * age * speedMultiplier;

        float opacity = 1.0;
        if (lifeRatio < u_fadeInTime / a_lifetime) {
            opacity = (lifeRatio * a_lifetime) / u_fadeInTime;
        } else if (lifeRatio > 1.0 - u_fadeOutTime / a_lifetime) {
            opacity = (1.0 - lifeRatio) * a_lifetime / u_fadeOutTime;
        }
        opacity *= a_baseOpacity * globalFadeIn;

        float distToLeft = position.x;
        float distToRight = u_canvasWidth - position.x;
        float distToTop = position.y;
        float distToBottom = u_canvasHeight - position.y;
        float distToEdge = min(min(distToLeft, distToRight), min(distToTop, distToBottom));

        if (distToEdge < u_edgeFadeZone) {
            opacity *= distToEdge / u_edgeFadeZone;
        }

        vec2 clipSpace = ((position / u_resolution) * 2.0 - 1.0) * vec2(1, -1);
        gl_Position = vec4(clipSpace, 0, 1);
        gl_PointSize = a_size;
        v_opacity = opacity;
        v_color = a_color;
    }
`,ue=`
    precision mediump float;

    varying float v_opacity;
    varying vec3 v_color;

    void main() {
        vec2 coord = gl_PointCoord - vec2(0.5);

        // Create a four-pointed star
        float absX = abs(coord.x);
        float absY = abs(coord.y);

        // Star parameters
        float innerSize = 0.12;    // Size of center square
        float armLength = 0.45;    // Length of star arms
        float armWidth = 0.08;     // Half-width of star arms at base

        float dist = 1.0; // Default to outside

        // Center square
        if (absX <= innerSize && absY <= innerSize) {
            dist = max(absX, absY) - innerSize;
        }
        // Horizontal arms (left and right points)
        else if (absY <= armWidth && absX <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedX = (absX - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedX * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absY - currentArmWidth;
        }
        // Vertical arms (top and bottom points)
        else if (absX <= armWidth && absY <= armLength) {
            // Taper the arms - they get narrower toward the tips
            float normalizedY = (absY - innerSize) / (armLength - innerSize);
            float taperFactor = 1.0 - normalizedY * 0.8; // Taper to 20% of original width
            float currentArmWidth = armWidth * taperFactor;
            dist = absX - currentArmWidth;
        }

        // Use smoothstep for anti-aliasing to reduce subpixel artifacts
        float alpha = 1.0 - smoothstep(-0.01, 0.01, dist);

        if (alpha <= 0.0) {
            discard;
        }

        gl_FragColor = vec4(v_color * v_opacity * alpha, v_opacity * alpha);
    }
`;function N(e,t,n){let r=e.createShader(t);if(r){if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))e.deleteShader(r);else return r}}function P(e,t,n){let r=e.createProgram();if(r){if(e.attachShader(r,t),e.attachShader(r,n),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))e.deleteProgram(r);else return r}}var F=class{seed;constructor(e){this.seed=e}next(){return this.seed=(this.seed*9301+49297)%233280,this.seed/233280}nextBetween(e,t){return e+(t-e)*this.next()}},I;function L(){if(!I){I=new Float32Array(72);for(let e=0;e<18;e++){let t=220*Math.PI/180*e,n=Math.cos(t),r=Math.sin(t);I[e*4]=n,I[e*4+1]=r,I[e*4+2]=-r,I[e*4+3]=n}}return I}function R(e,t){if(`coords`in e)return e;let[n,r]=e,[i,a,o]=n.coords,[s,c,l]=r.coords;return p({space:`srgb`,coords:[t.nextBetween(i||0,s||0),t.nextBetween(a||0,c||0),t.nextBetween(o||0,l||0)]})}var z={sparkles:`JxY8hVTW`},B={centerShift:[0,-36]},V=15,H=v(({color:e=`purple`,centerShift:t=B.centerShift,isDisabled:n,className:r,onRequestAnimation:i})=>{let a=C(),o=C(0);return T(()=>{if(!n)return M(a.current,{color:k[`${e}Gradient`],centerShift:t})},[t,e,n]),S(()=>{i&&i(()=>{if(n)return;let r=Date.now();r-o.current<V||(o.current=r,M(a.current,{color:k[`${e}Gradient`],centerShift:t,...ie}))})},[t,e,n,i]),y(`canvas`,{ref:a,className:w(z.sparkles,r)})}),U={root:`woZWPU7X`,preview:`-moeQylm`,previewHidden:`mGT1XdIL`,canvas:`fDA6MU2y`,ready:`UbJiz6U-`},W=v(({size:e})=>{let t=C(),n=a(s),[r,i]=f(),[o,c]=f(),l=n&&!o;if(S(()=>{if(!l)return;let e=t.current,n,r=!1;return h(async()=>{let{setupDiamond:e}=await import(`./diamond-B0oeGnKT.js`);return{setupDiamond:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url).then(({setupDiamond:t})=>{r||(n=t(e,i,c))},c),()=>{r=!0,n?.()}},[l]),!l)return y(ne,{tgsUrl:d.BlueDiamond,previewUrl:b.BlueDiamond,size:e,play:n,nonInteractive:!n});let u=Math.round(e*(window.devicePixelRatio||1));return x(`div`,{className:U.root,style:`width: ${e}px; height: ${e}px`,children:[y(`img`,{src:b.BlueDiamond3d,alt:``,draggable:!1,className:w(U.preview,r&&U.previewHidden)}),y(`canvas`,{ref:t,className:w(U.canvas,r&&U.ready),width:u,height:u,style:`width: ${e}px; height: ${e}px`})]})}),G={root:`QcfrGLdX`,star:`nDPg-zs5`,star_purple:`-f2S1Tk6`,starPurple:`-f2S1Tk6`},K=50;function de({className:e,color:t,centerShift:n,onMouseMove:r}){let i=c(),a=C(),o=u(e=>{let t=e.currentTarget.getBoundingClientRect(),i=t.left+t.width/2+n[0],o=t.top+t.height/2+n[1],s=e.clientX-i,c=e.clientY-o,l=Math.max(-1,Math.min(1,s/K)),u=Math.max(-1,Math.min(1,c/K)),d=l*40,f=-u*40;m(()=>{a.current.style.transform=`scale(1.1) rotateX(${f}deg) rotateY(${d}deg)`}),r()}),s=u(()=>{m(()=>{a.current.style.transform=``})});return y(`div`,{className:w(G.root,e),onMouseMove:o,onMouseLeave:s,children:y(`div`,{ref:a,className:w(G.star,G[`star_${t}`]),role:`img`,"aria-label":i(`TelegramStars`)})})}var fe=v(de),q={root:`cK6KQXnQ`,"ai-egg":`ZP86O9Hy`,aiEgg:`ZP86O9Hy`,title:`xRm-Im3m`,description:`IQdQ9MU9`,particles:`_8ooQ3s8b`,stickerWrapper:`hHs2sTV-`,diamond3d:`tPAJ2-tU`,diamond3D:`tPAJ2-tU`,cocoon:`Rlhm9gZk`},pe=new URL(`cocoon-BF0OzgfP.avif`,import.meta.url).href,J=8*n,me=130,Y={centerShift:[0,-36]};function he({model:e,sticker:t,color:n,title:i,description:a,isDisabled:o,className:s,modelClassName:c,titleClassName:l}){let d=C(),f=C(),p=u(()=>{f.current?.()}),m=u(e=>{f.current=e});return x(`div`,{className:w(q.root,q[e],s),children:[y(H,{color:n,centerShift:Y.centerShift,isDisabled:o,className:q.particles,onRequestAnimation:m}),e===`swaying-star`?y(fe,{className:c,color:n,centerShift:Y.centerShift,onMouseMove:p}):e===`ai-egg`?y(`img`,{src:pe,alt:``,role:`presentation`,"aria-hidden":`true`,className:w(q.cocoon,c),draggable:!1,onMouseMove:p}):e===`diamond-3d`?y(`div`,{className:w(q.diamond3d,c),onMouseMove:p,children:y(W,{size:me})}):e===`sticker`&&t&&y(`div`,{ref:d,className:w(q.stickerWrapper,c),style:`width: ${J}px; height: ${J}px`,onMouseMove:p,children:y(r,{containerRef:d,sticker:t,size:J,shouldPreloadPreview:!0,shouldLoop:!0})}),y(`h2`,{className:w(q.title,l),children:i}),y(`div`,{className:q.description,children:a})]})}var ge=v(he),X={table:`RMEi5Sgb`,cell:`AEl8NMjg`,title:`IypKoG1m`,value:`ZO-KCUSl`,fullWidth:`_1WIqSuNB`,chatItem:`J6it2-iy`,customPeerItem:`hCQ8wSNV`},_e=v(({tableData:e,className:t,onChatClick:n})=>{let{openChat:r}=o(),i=u(e=>{n?n(e):r({id:e})});if(!e?.length)return;function a(e){return typeof e==`object`&&`chatId`in e?y(D,{peerId:e.chatId,className:X.chatItem,forceShowSelf:!0,withEmojiStatus:e.withEmojiStatus,clickArg:e.chatId,onClick:i}):typeof e==`object`&&`customPeer`in e?y(D,{customPeer:e.customPeer,className:w(X.chatItem,X.customPeerItem)}):e}return y(`div`,{className:w(X.table,t),children:e.map(([e,t])=>x(l,{children:[!!e&&y(`div`,{className:w(X.cell,X.title),children:e}),y(`div`,{className:w(X.cell,X.value,!e&&X.fullWidth),children:a(t)})]}))})}),Z={root:`FEEwg5rl`,secondary:`_51eeI1vd`,topIcon:`_0fVPMdEi`,premiumGradient:`oEaPoig5`,content:`_7xJ2IMc7`,listItems:`_4Smlf3-h`,listItemTitle:`lPVHA-w3`,separator:`V6iMhrLh`},Q=v(({className:e,isOpen:t,listItemData:n,headerIconName:r,headerIconPremiumGradient:a,header:o,footer:s,buttonText:c,hasBackdrop:l,absoluteCloseButtonColor:u,withSeparator:d,isNativeDialog:f,contentClassName:p,onClose:m,onButtonClick:h})=>x(E,{isOpen:t,className:w(Z.root,e),contentClassName:w(Z.content,p),hasAbsoluteCloseButton:!0,isNativeDialog:f,absoluteCloseButtonColor:u||(l?`translucent-white`:void 0),onClose:m,children:[r&&y(`div`,{className:w(Z.topIcon,a&&Z.premiumGradient),children:y(i,{name:r})}),o,y(`div`,{className:Z.listItems,children:n?.map(([e,t,n])=>x(te,{isStatic:!0,multiline:!0,icon:e,className:Z.listItem,children:[y(`span`,{className:w(`title`,Z.listItemTitle),children:t}),y(`span`,{className:`subtitle`,children:n})]}))}),d&&y(re,{className:Z.separator}),s,!!c&&y(_,{onClick:h||m,children:c})]}));function ve(e,t,n,r,i){if($())return;let a={duration:i,easing:`ease`};e.animate([{height:`${n}px`},{height:`${r}px`}],{...a,pseudoElement:`::before`}),t.animate([{clipPath:`inset(0 0 ${r-n}px)`},{clipPath:`inset(0)`}],a)}function ye(e,t,n,r,i=`ease`){t===n||$()||e.animate([{height:`${t}px`,overflow:`hidden`},{height:`${n}px`,overflow:`hidden`}],{duration:r,easing:i})}function be(e,t,n,r,i=`ease`){$()||e.animate([{transform:`translate(${t}px, ${n}px)`},{transform:`none`}],{duration:r,easing:i,composite:`add`,fill:`backwards`})}function $(){return!ee(e())}export{_e as a,H as c,Q as i,ve as n,ge as o,be as r,W as s,ye as t};
//# sourceMappingURL=layoutChangeAnimation-CVdo-Gky.js.map