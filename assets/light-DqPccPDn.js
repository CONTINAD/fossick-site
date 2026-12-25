import{Bt as e,C as t,Ct as n,D as r,E as i,G as a,Ht as o,J as s,Lt as c,Pt as l,Rt as u,S,bt as f,dt as p,et as m,ft as g,h,k,kt as v,l as E,n as b,r as T,t as d,tt as C,wt as w,x,y,zt as D}from"./three.module-D3lPI8T1.js";var O={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},_=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},A=new p(-1,1,1,-1,0,1),j=new class extends E{constructor(){super(),this.setAttribute(`position`,new i([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new i([0,2,0,0,2,0],2))}},M=class{constructor(e){this._mesh=new m(j,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,A)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},N=class extends _{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof w?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=c.clone(e.uniforms),this.material=new w({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new M(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},P=class extends _{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},F=class extends _{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},I=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new u);this._width=n.width,this._height=n.height,t=new o(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:k}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new N(O),this.copyPass.material.blending=0,this.timer=new l}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}P!==void 0&&(r instanceof P?n=!0:r instanceof F&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new u);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},L=class extends _{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new h}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},R={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new h(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},z=class e extends _{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new u(256,256):new u(e.x,e.y),this.clearColor=new h(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new o(i,a,{type:k,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new o(i,a,{type:k,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new o(i,a,{type:k,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let s=R;this.highPassUniforms=c.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new w({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new u(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let S=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=S,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=c.clone(O.uniforms),this.blendMaterial=new w({uniforms:this.copyUniforms,vertexShader:O.vertexShader,fragmentShader:O.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new h,this._oldClearAlpha=1,this._basic=new C,this._fsQuad=new M(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new u(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new w({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new u(.5,.5)},direction:{value:new u(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new w({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};z.BlurDirectionX=new u(1,0),z.BlurDirectionY=new u(0,1);var B=class extends x{constructor(e){super(e),this.type=k}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},i=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},o=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,S;for(;r<s&&o<e.byteLength;){S=e[o++];let n=S>128;if(n&&(S-=128),(S===0||r+S>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<S;e++)l[r++]=t}else l.set(e.subarray(o,o+S),r),r+=S,o+=S}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},c=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},l=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=S.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=S.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=S.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=S.toHalfFloat(1)},u=new Uint8Array(e);u.pos=0;let f=i(u),p=f.width,m=f.height,g=o(u.subarray(u.pos),p,m),h,v,E;switch(this.type){case r:E=g.length/4;let e=new Float32Array(E*4);for(let t=0;t<E;t++)c(g,t*4,e,t*4);h=e,v=r;break;case k:E=g.length/4;let t=new Uint16Array(E*4);for(let e=0;e<E;e++)l(g,e*4,t,e*4);h=t,v=k;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:p,height:m,data:h,header:f.string,gamma:f.gamma,exposure:f.exposure,type:v,colorSpace:s,minFilter:a,magFilter:a,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},V={uLight:{value:null},uLampPos:{value:new D},uLampDir:{value:new D(0,0,-1)},uLampCol:{value:new h(1,.9,.77)},uLampOn:{value:0},uSkyCol:{value:new h(.62,.7,.82)},uHaze:{value:new h(1.1,.8,.48)},uSunDir:{value:new D(0,1,0)},uWater:{value:-60},uTime:{value:0},uWash:{value:new e(0,0,0,0)}},H=`
uniform highp sampler3D uLight; uniform vec3 uLampPos, uLampDir, uLampCol, uSkyCol, uHaze, uSunDir; uniform float uLampOn, uWater, uTime;
varying vec3 vW; varying vec3 vWN;
float skyAt(vec3 p){ if (p.y > 3.4 || max(abs(p.x), abs(p.z)) > 6.9) return 1.; vec3 c = vec3(p.x / 14. + .5, p.z / 14. + .5, (4. - p.y) / 68.); return texture(uLight, c).r; }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
vec3 lampBounce(vec3 p, vec3 n){ vec3 d = p - uLampPos; float r = dot(d, d); float k = .55 + .45 * dot(n, -normalize(d + vec3(0., 1e-3, 0.))); return uLampCol * uLampOn * k / (1.6 + r * .55); }
float vnS(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y), mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y), f.z); }
/** the crowns overhead: sun comes through in patches that drift a little with the wind */
float dapple(vec3 p){ vec3 q = p - uSunDir * dot(p, uSunDir); q += vec3(sin(uTime * .31 + q.x * .3), 0., cos(uTime * .27 + q.z * .3)) * .09; float a = vnS(q * .42 + 31.), b = vnS(q * 1.15 + 7.), c = vnS(q * 3.1); return mix(.14, 1.24, smoothstep(.36, .52, a * .52 + b * .33 + c * .15)); }
/** light that hangs in the air between the eye and the wall */
vec3 airLight(vec3 col, vec3 p){
  vec3 o = cameraPosition, d = p - o; float L = length(d); vec3 v = d / max(L, 1e-4);
  float far = 1. - exp(-max(L - 10., 0.) * .0105 * mix(1., .25, smoothstep(6., 22., o.y))); // from above there is less of it to look through
  vec3 hz = mix(vec3(.12, .215, .20), vec3(.80, .60, .28), pow(max(dot(v, uSunDir) * .5 + .5, 0.), 2.6)) * .92;
  float m = min(L, 16.), st = m / float(STEPS), j = hash13(vec3(gl_FragCoord.xy, 1.)); vec3 s = vec3(0.);
  if (o.y < 3.2 || p.y < 0.) for (int i = 0; i < STEPS; i++) {
    vec3 q = o + v * (float(i) + j) * st; float sky = q.y > .2 ? 0. : skyAt(q); vec3 lp = q - uLampPos; float r = dot(lp, lp);
    float cone = smoothstep(.62, .98, dot(lp / sqrt(r + 1e-4), uLampDir));
    s += uSkyCol * sky * sky * .012 + uLampCol * uLampOn * cone * .012 / (.5 + r);
  }
  col = clamp(col, vec3(0.), vec3(5.)); // one wild pixel must not turn into a glowing ball
  col = col * exp(-m * .012 * step(p.y, .2)) + s * st;
  return mix(col, hz * .95, far * .85);
}
`,U=b.lights_fragment_begin.replace(`getDirectionalLightInfo( directionalLight, directLight );`,`getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= smoothstep(.01, .1, gSky) * dapple(vW);`),W=(e,t={})=>(e.onBeforeCompile=n=>{Object.assign(n.uniforms,V,e.userData.u??{}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vW; varying vec3 vWN;
${t.vhead??``}`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
      { vec4 wp_ = vec4(transformed, 1.); 
      #ifdef USE_INSTANCING
        wp_ = instanceMatrix * wp_;
      #endif
      vW = (modelMatrix * wp_).xyz; vec3 on_ = objectNormal;
      #ifdef USE_INSTANCING
        on_ = mat3(instanceMatrix) * on_;
      #endif
      vWN = normalize(mat3(modelMatrix) * on_); }`),t.vbody&&(n.vertexShader=n.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
`+t.vbody));let r=n.fragmentShader.replace(`#include <common>`,`#include <common>
#define STEPS ${t.steps??6}
${H}
${t.head??``}
float gSky = 1., gAO = 1., gBounce = 1.;`);t.body&&(r=r.replace(`#include <map_fragment>`,t.body)),r=r.replace(`#include <lights_fragment_begin>`,`
      ${t.body?``:`gSky = skyAt(vW + normalize(vWN) * .3);`}
      ${U}`).replace(`#include <lights_fragment_maps>`,`#include <lights_fragment_maps>
      { float sk = gSky * gAO; iblIrradiance *= sk; radiance *= sk * sk; irradiance *= sk;
        vec3 wn = inverseTransformDirection(normal, viewMatrix);
        irradiance += lampBounce(vW, wn) * gAO * gBounce;
        // daylight thrown about by sunlit earth just below the edge
        if (vW.y < .3) irradiance += vec3(1.25, .86, .55) * (gSky * gSky * exp(min(vW.y, 0.) * .55) * smoothstep(.15, -.35, vW.y) * mix(.6, 1., gAO));
        radiance += lampBounce(vW, wn) * .5 * gAO; }`).replace(`#include <opaque_fragment>`,`outgoingLight = airLight(outgoingLight, vW);
#include <opaque_fragment>`).replace(`#include <fog_fragment>`,``),n.fragmentShader=r},e.customProgramCacheKey=()=>`hole`+(t.steps??6)+(t.body?.length??0)+(t.head?.length??0)+(t.vbody??``),e),G={low:{name:`low`,dpr:1.25,shadow:1024,msaa:0,steps:3,bloom:!0,small:!0,plants:.35,lampShadow:!1},mid:{name:`mid`,dpr:1.25,shadow:2048,msaa:4,steps:5,bloom:!0,small:!1,plants:.7,lampShadow:!1},high:{name:`high`,dpr:1.5,shadow:4096,msaa:4,steps:8,bloom:!0,small:!1,plants:1,lampShadow:!0}},K={uniforms:{tDiffuse:{value:null},uExp:{value:1},uTime:{value:0},uHurt:{value:0},uUnder:{value:0},uRes:{value:new u(1,1)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
  varying vec2 vUv; uniform sampler2D tDiffuse; uniform float uExp, uTime, uHurt, uUnder; uniform vec2 uRes;
  vec3 aces(vec3 v){ const mat3 A = mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777), B = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602); v = A * v; vec3 a = v * (v + .0245786) - .000090537, b = v * (.983729 * v + .4329510) + .238081; return clamp(B * (a / b), 0., 1.); }
  float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + uTime) * 43758.5453); }
  void main(){
    vec2 u = vUv; if (uUnder > .01) u += vec2(sin(u.y * 22. + uTime * 2.1), cos(u.x * 19. + uTime * 1.7)) * .0035 * uUnder;
    vec2 e = 1. / uRes; vec3 c = texture2D(tDiffuse, u).rgb;
    #define T(o) aces(max(texture2D(tDiffuse, u + o).rgb, 0.) * k)
    float k = uExp * 1.15; c = mix(c, mix(vec3(dot(c, vec3(.3, .5, .2))), c, .62) * vec3(.50, .52, .40) + vec3(.0008, .0009, .0006), uUnder); c = aces(max(c, 0.) * k);
    vec3 n = T(vec2(e.x, 0.)) + T(vec2(-e.x, 0.)) + T(vec2(0., e.y)) + T(vec2(0., -e.y)); c = clamp(c + (c - n * .25) * .45, 0., 1.);
    c = pow(c, vec3(1. / 2.2));
    float l = dot(c, vec3(.2126, .7152, .0722));
    c = mix(vec3(l), c, 1.06); c += (vec3(-.004, .002, .014) * (1. - l) + vec3(.014, .004, -.012) * l) * .9;   // cool in the shade, warm in the light
    vec2 q = vUv - .5; c *= 1. - dot(q, q) * .55; c = mix(c, c * vec3(1.1, .5, .4), uHurt * dot(q, q) * 2.);
    c += (h(gl_FragCoord.xy) - .5) * .022; gl_FragColor = vec4(c, 1.);
  }`},q=class{r;scene=new n;cam=new g(72,1,.04,900);sun=new t(0xffd6a0,5.2);lamp=new v(0xffecd2,0,40,.86,.9,1.25);comp;bloom;final;q;exposure=1;sunDir=new D;scale=1;constructor(e,t){this.q=t;let n=this.r=new T({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1});n.toneMapping=0,n.shadowMap.enabled=!0,n.shadowMap.type=1,n.info.autoReset=!1;let r=this.sun;r.castShadow=!0,r.shadow.mapSize.setScalar(t.shadow);let i=r.shadow.camera;i.left=i.bottom=-24,i.right=i.top=24,i.near=1,i.far=160,r.shadow.bias=-4e-4,r.shadow.normalBias=.03,r.shadow.radius=2.2,this.scene.add(r,r.target,this.lamp,this.lamp.target),t.lampShadow&&(this.lamp.castShadow=!0,this.lamp.shadow.mapSize.setScalar(1024),this.lamp.shadow.camera.near=.25,this.lamp.shadow.bias=-.002,this.lamp.shadow.normalBias=.02,this.lamp.shadow.radius=3),this.setComposer(),this.size(),addEventListener(`resize`,()=>this.size())}setComposer(){let e=new o(4,4,{type:k,samples:this.q.msaa});this.comp=new I(this.r,e),this.comp.addPass(new L(this.scene,this.cam)),this.bloom=new z(new u(256,256),.16,.5,2.2),this.q.bloom&&this.comp.addPass(this.bloom),this.final=new N(K),this.final.material.toneMapped=!1,this.comp.addPass(this.final)}size(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio,this.q.dpr)*this.scale;this.r.setPixelRatio(n),this.r.setSize(e,t),this.comp.setPixelRatio(n),this.comp.setSize(e,t),this.cam.aspect=e/t,this.cam.fov=this.fov(),this.cam.updateProjectionMatrix(),this.final.uniforms.uRes.value.set(e*n,t*n)}fov(){return innerWidth/innerHeight<1?84:70}async env(e){let t=await new B().setDataType(r).loadAsync(e),{data:n,width:i,height:a}=t.image,o=0,c=0;for(let e=0;e<i*a;e++){let t=n[e*4]+n[e*4+1]+n[e*4+2];t>o&&(o=t,c=e)}let l=(c%i+.5)/i,u=(Math.floor(c/i)+.5)/a*Math.PI,S=(l-.5)*2*Math.PI;this.sunDir.set(Math.cos(S)*Math.sin(u),Math.cos(u),Math.sin(S)*Math.sin(u)),this.sunDir.y<.34&&(this.sunDir.y=.34,this.sunDir.normalize());for(let e=0;e<i*a*4;e++)n[e]>24&&(n[e]=24);t.mapping=303,t.colorSpace=s,t.needsUpdate=!0;let f=new d(this.r);this.scene.environment=f.fromEquirectangular(t).texture,f.dispose(),this.scene.background=t,this.scene.environmentIntensity=1,V.uSunDir.value.copy(this.sunDir),this.sun.position.copy(this.sunDir).multiplyScalar(70)}render(e){V.uTime.value+=e,this.final.uniforms.uTime.value=V.uTime.value%100,this.final.uniforms.uExp.value=this.exposure,this.r.info.reset(),this.comp.render(e)}},J=.5,Y=class{data=new Uint8Array(106624);tex;a=new Float32Array(900);b=new Float32Array(900);open=new Uint8Array(106624);constructor(){this.data.fill(255);let e=this.tex=new y(this.data,28,28,136);e.format=f,e.minFilter=e.magFilter=a,e.unpackAlignment=1,e.needsUpdate=!0}update(e,t){let n=Math.min(136,Math.ceil((t+4+3)/J)),r=this.a,i=this.b;r.fill(1);for(let t=0;t<136;t++){let a=4-(t+.5)*J;if(i.fill(+(a>.3)),t<n){for(let n=1;n<=28;n++)for(let o=1;o<=28;o++){let s=(o-.5-14)*J,c=(n-.5-14)*J,l=n*30+o,u=a>.6?-1:e.g.d(s,a,c),S=u<.08?1:u<.34?1-(u-.08)/.26:0;this.open[t*28*28+(n-1)*28+o-1]=S*255,i[l]=S*(r[l]*.3+(r[l-1]+r[l+1]+r[l-30]+r[l+30])*.11+(r[l-30-1]+r[l-30+1]+r[l+30-1]+r[l+30+1])*.065)}if(a<.3)for(let e=0;e<6;e++)for(let e=1;e<=28;e++)for(let n=1;n<=28;n++){let r=e*30+n,a=this.open[t*28*28+(e-1)*28+n-1];if(a){let e=Math.max(i[r-1],i[r+1],i[r-30],i[r+30])*.72*a/255;e>i[r]&&(i[r]=e)}}}for(let e=0;e<28;e++)for(let n=0;n<28;n++)this.data[t*28*28+e*28+n]=Math.min(1,i[(e+1)*30+n+1])*255;let o=r;r=i,i=o}let a=this.data,o=this.open;for(let e=Math.floor(3.7/J);e<n;e++)for(let t=0;t<28;t++)for(let n=0;n<28;n++){let r=e*28*28+t*28+n;if(o[r]>40)continue;let i=0;n&&(i=Math.max(i,a[r-1])),n<27&&(i=Math.max(i,a[r+1])),t&&(i=Math.max(i,a[r-28])),t<27&&(i=Math.max(i,a[r+28])),o[r]===0&&(a[r]=Math.max(a[r],Math.min(254,i*.8)))}this.tex.needsUpdate=!0}at(e,t,n){let r=Math.floor(e/J+14),i=Math.floor(n/J+14),a=Math.floor((4-t)/J);return r<0||i<0||r>=28||i>=28||a<0?1:a>=136?0:this.data[a*28*28+i*28+r]/255}};export{V as a,H as i,G as n,W as o,q as r,Y as t};