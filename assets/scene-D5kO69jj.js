import{C as at,M as ge,G as X,S as we,a as ye,V as H,b as Ae,c as Bt,d as Y,e as Pn,f as ze,I as Tn,F as yt,g as ve,h as zt,W as Ln,B as ne,i as Ee,j as Yt,U as Pe,k as On,l as Dt,m as bt,L as Cn,n as Ft,o as an,R as rn,p as Kt,q as $t,r as In,s as Ce,T as Dn,Q as cn,t as Ot,D as Nt,u as Te,v as ln,w as Ut,x as Un,y as Bn,z as dn,A as fn,E as un,H as Fn,N as Nn,J as Rn,K as Xt,O as Ie,P as jn,X as Wn,Y as Hn,Z as De,_ as kn,$ as Gn,a0 as Vn,a1 as Yn,a2 as Ue,a3 as Xn,a4 as qn}from"./GLTFLoader-Dq-H8-7a.js";import{s as Et,t as rt,r as pn,u as Zn,v as Kn,x as $n,y as Qn,T as Be,z as Jn,A as to,B as eo,C as no,D as oo,F as so,G as io,I as ao,J as qt,S as ro,K as co,L as lo,M as fo,N as Tt,O as uo,Q as po,R as be,U as ho,V as mo,W as go,X as wo,Y as yo,Z as vo,_ as bo}from"./index-9C2oYR5J.js";import{c as xe,f as xo,a as So,m as Mo,r as _o,b as hn,F as Ao,d as zo,D as mn,e as Se,s as gn,g as wn,l as yn,i as Eo,j as Ct,h as Po,k as To,n as Lo,t as Oo,o as Co,p as Io,q as Do,u as Uo,v as Bo,w as Fo,x as No,y as Ro}from"./viewmodel-CT_qm8YC.js";const jo=76,Wo=67,Ho=160,Fe=20,ko=120,Go=38,Vo=24;function vn(e,t){return!e||e.some(([o,s])=>t>=o&&t<s)}function Ne(e,{player:t,track:o,gear:s,color:n,mark:a,alive:f,death:r}){const i=t.player_id,l=new at(n),c=new ge({color:l,roughness:.75}),m=new ge({color:l,emissive:l,emissiveIntensity:.55,depthTest:!1,depthWrite:!1}),h=new X,g=xe(c),p=xe(c,!0);h.add(g,p);const u=xo(),w=a?new we(new ye({map:a,sizeAttenuation:!1,depthWrite:!1,fog:!1})):null,x=So();e.add(h,u,x),w&&e.add(w);const S=s.shots.filter(B=>B.player_id===i),T=Mo({track:o,shots:S.map(B=>B.t_ms),zoomed:s.zoomed?.[i],reloads:_o(s,i)}),C=hn(),I=new H;let D=null,F=!1,V={delay:NaN,at:new Map};const ot=new Ae(new H,Ho),K=r&&r.t_ms-1,st=B=>T(K==null?B:Math.min(B,K));function et(B){const W=st(B);return q(W.now),D?.pose(W,Po(s,i,B).item,r&&B>=r.t_ms?{clip:r.clip,ms:B-r.t_ms}:null),W}function q(B){const{x:W,y:nt,z:lt}=rt(B.position);h.position.set(W,nt,lt),Ct(h,B.yaw)}function ct(B,W){return V.delay!==W&&(V={delay:W,at:new Map}),!V.at.has(B)&&D&&(et(B.t_ms-W),V.at.set(B,D.muzzle())),V.at.get(B)?.clone()??null}return{muzzle:ct,async load(B){const W=t.agent?await yn(t.agent,Eo(s,i),B,C).catch(()=>null):null;if(F)return W?.dispose();D=W,V={delay:NaN,at:new Map},W&&h.add(W.object)},draw({time:B,delayMs:W,xray:nt,camera:lt,view:dt,height:xt,probes:St}){const d=S.filter(O=>B>=O.t_ms&&B<O.t_ms+Ao).at(-1),v=d&&ct(d,W);u.visible=!!v,v&&(u.position.copy(v),u.scale.setScalar(45*zo(d.weapon)));const y=B-W,b=Et(o,K==null?y:Math.min(y,K));q(b),ot.center.copy(h.position);const z=!!r&&y>=r.t_ms,_=vn(f,y)&&!z,E=z&&y<r.t_ms+mn&&!nt&&!!D?.canDie(r.clip);h.visible=(_||E)&&dt.intersectsSphere(ot);const L=Bt.clamp((jo-b.eyeHeight)/Fe,0,1);if(I.copy(h.position).setY(h.position.y-Se+Fe*L),x.visible=h.visible&&!nt,x.position.copy(I).setY(I.y+1.5),x.scale.setScalar(ko*(E?1.4:1)),w&&(w.visible=_,w.position.copy(h.position),w.position.y+=b.eyeHeight+Go,w.scale.setScalar(2*Vo*Math.tan(Bt.degToRad(lt.fov/2))/Math.max(1,xt)/lt.zoom),w.material.depthTest=!nt,w.renderOrder=nt?1001:0),!h.visible)return;gn(C,St?.near(I)??wn,lt);const U=nt||!D;U||et(y);const P=E&&D?.hips();P&&x.position.setX(P.x).setZ(P.z),D&&(D.object.visible=!U),p.visible=U&&b.eyeHeight<Wo,g.visible=U&&!p.visible;for(const O of[g,p])O.traverse(N=>{N.renderOrder=nt?1e3:0,N instanceof Y&&(N.material=nt?m:c)})},dispose(){F=!0,D?.dispose(),x.material.map?.dispose();for(const B of[c,m,u.material,x.material])B.dispose();w?.material.dispose()}}}function Yo(e,t){const s=document.createElement("canvas");s.width=s.height=64;const n=s.getContext("2d");n.beginPath(),n.arc(64/2,64/2,t?64/2-4:64/6,0,Math.PI*2),n.fillStyle=t?"#0b1014":e,n.fill(),t&&(n.save(),n.clip(),n.drawImage(t,4,4,56,56),n.restore(),n.strokeStyle=e,n.lineWidth=6,n.stroke());const a=new Pn(s);return a.colorSpace=ze,a}const Me=["#edf1f3","#9aa8b2"];function Qt(e){return pn(e)??Me[1]}function Le(e){const[t,o]=[e.subject_id,e.opponent_id].map(s=>pn(e.players.find(n=>n.player_id===s)?.team));return t&&o&&t!==o?[t,o]:[Me[0],Me[1]]}const Xo=50,qo=34;function Zo(e,t,o=[],s=e.players){const[n,a]=Le(e),f=o.filter(g=>g.round!==null&&g.round===e.round&&g.t_ms<=t+Xo),r=g=>f.some(p=>p.victim_id===g&&p.t_ms>=e.start_ms)||e.hits.some(p=>p.killed&&p.victim_id===g&&p.t_ms<=t),i=[];for(const{player:g,track:p,alive:u}of e.others??[]){const w=vn(u,t)?Et(p,t):null;w&&i.push({id:g.player_id,color:Qt(g.team),at:w,role:"other"})}for(const[g,p,u]of[[e.opponent_id,a,"opponent"],[e.subject_id,n,"viewer"]]){const w=r(g)?null:Et(e.tracks[g],t);w&&i.push({id:g,color:p,at:w,role:u})}const l=new Map(s.map(g=>[g.player_id,g.team])),c=new Set(i.map(g=>g.id)),h=[...new Map(f.map(g=>[g.victim_id,g])).values()].flatMap(({victim_id:g,victim_at:p})=>g&&p&&!c.has(g)?[{color:Qt(l.get(g)),...p}]:[]);return{alive:i,dead:h}}function ui(e,t,o,s,n={}){const a=e.getContext("2d");if(!a||!t)return;const{alive:f,dead:r}=Zo(o,s,n.kills,n.players);a.setTransform(e.width/t,0,0,e.height/t,0,0),a.globalAlpha=1,a.clearRect(0,0,t,t);const i=n.map,l=i?Zn(i,t,t,8):null,c=[...f.map(S=>S.at.position),...r],m=Kn({min_x:Math.min(...c.map(S=>S.x))-300,max_x:Math.max(...c.map(S=>S.x))+300,min_y:Math.min(...c.map(S=>S.y))-300,max_y:Math.max(...c.map(S=>S.y))+300},t,t,12),h=S=>i&&l?no(i.asset,l,S.x,S.y):oo(m,S.x,S.y),g=S=>i?so(i.asset,S):io(S);i&&l&&$n(a,i,l,.75);const[p,u]=[h({x:0,y:0}),h({x:1e3,y:0})];n.utility&&Qn(a,n.utility.items,s,{project:h,heading:g,scale:Math.hypot(u.x-p.x,u.y-p.y)/1e3,team:()=>Be,icon:()=>{},emphasis:()=>1});const w=n.spikes?.find(S=>S.round===o.round&&S.planted_ms<=s&&!(S.defused_ms!==null&&S.defused_ms<=s));if(w?.at){const S=h(w.at);Jn(a,S.x,S.y,7)}const x=t<170;for(const S of r){const T=h(S);to(a,T.x,T.y,S.color,x?3.5:5)}for(const{id:S,color:T,at:C,role:I}of f){const{x:D,y:F}=h(C.position),V=g(C.yaw),ot=Math.atan2(V.y,V.x),K=I==="other"&&x?void 0:n.icons?.get(S),st=(I==="other"?7:9)*(x?.8:1);I!=="other"?(a.globalAlpha=.35,a.fillStyle=T,a.beginPath(),a.moveTo(D,F),a.arc(D,F,qo,ot-Math.PI/6,ot+Math.PI/6),a.fill(),a.globalAlpha=1):Ko(a,D,F,ot,K?st:st/2,T),eo(a,D,F,T,K,st),I==="viewer"&&(a.beginPath(),a.arc(D,F,st+2,0,Math.PI*2),a.strokeStyle=Be,a.lineWidth=1.5,a.stroke())}}function Ko(e,t,o,s,n,a){const f=n+5;e.beginPath(),e.moveTo(t+Math.cos(s)*f,o+Math.sin(s)*f);for(const r of[.7,-.7])e.lineTo(t+Math.cos(s+r)*n,o+Math.sin(s+r)*n);e.closePath(),e.fillStyle=a,e.fill(),e.strokeStyle=ao,e.lineWidth=.75,e.stroke()}const Re=new ne,jt=new H;class bn extends Tn{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],o=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],s=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(s),this.setAttribute("position",new yt(t,3)),this.setAttribute("uv",new yt(o,2))}applyMatrix4(t){const o=this.attributes.instanceStart,s=this.attributes.instanceEnd;return o!==void 0&&(o.applyMatrix4(t),s.applyMatrix4(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const s=new ve(o,6,1);return this.setAttribute("instanceStart",new zt(s,3,0)),this.setAttribute("instanceEnd",new zt(s,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let o;t instanceof Float32Array?o=t:Array.isArray(t)&&(o=new Float32Array(t));const s=new ve(o,6,1);return this.setAttribute("instanceColorStart",new zt(s,3,0)),this.setAttribute("instanceColorEnd",new zt(s,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ln(t.geometry)),this}fromLineSegments(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ne);const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;t!==void 0&&o!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Re.setFromBufferAttribute(o),this.boundingBox.union(Re))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ae),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,o=this.attributes.instanceEnd;if(t!==void 0&&o!==void 0){const s=this.boundingSphere.center;this.boundingBox.getCenter(s);let n=0;for(let a=0,f=t.count;a<f;a++)jt.fromBufferAttribute(t,a),n=Math.max(n,s.distanceToSquared(jt)),jt.fromBufferAttribute(o,a),n=Math.max(n,s.distanceToSquared(jt));this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}Dt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new On(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yt.line={uniforms:Pe.merge([Dt.common,Dt.fog,Dt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Oe extends Ee{constructor(t){super({type:"LineMaterial",uniforms:Pe.clone(Yt.line.uniforms),vertexShader:Yt.line.vertexShader,fragmentShader:Yt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const se=new bt,je=new H,We=new H,Q=new bt,J=new bt,ft=new bt,ie=new H,ae=new Ft,tt=new Cn,He=new H,Wt=new ne,Ht=new Ae,ut=new bt;let pt,vt;function ke(e,t,o){return ut.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),ut.multiplyScalar(1/ut.w),ut.x=vt/o.width,ut.y=vt/o.height,ut.applyMatrix4(e.projectionMatrixInverse),ut.multiplyScalar(1/ut.w),Math.abs(Math.max(ut.x,ut.y))}function $o(e,t){const o=e.matrixWorld,s=e.geometry,n=s.attributes.instanceStart,a=s.attributes.instanceEnd,f=Math.min(s.instanceCount,n.count);for(let r=0,i=f;r<i;r++){tt.start.fromBufferAttribute(n,r),tt.end.fromBufferAttribute(a,r),tt.applyMatrix4(o);const l=new H,c=new H;pt.distanceSqToSegment(tt.start,tt.end,c,l),c.distanceTo(l)<vt*.5&&t.push({point:c,pointOnLine:l,distance:pt.origin.distanceTo(c),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}function Qo(e,t,o){const s=t.projectionMatrix,a=e.material.resolution,f=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,l=r.attributes.instanceEnd,c=Math.min(r.instanceCount,i.count),m=-t.near;pt.at(1,ft),ft.w=1,ft.applyMatrix4(t.matrixWorldInverse),ft.applyMatrix4(s),ft.multiplyScalar(1/ft.w),ft.x*=a.x/2,ft.y*=a.y/2,ft.z=0,ie.copy(ft),ae.multiplyMatrices(t.matrixWorldInverse,f);for(let h=0,g=c;h<g;h++){if(Q.fromBufferAttribute(i,h),J.fromBufferAttribute(l,h),Q.w=1,J.w=1,Q.applyMatrix4(ae),J.applyMatrix4(ae),Q.z>m&&J.z>m)continue;if(Q.z>m){const T=Q.z-J.z,C=(Q.z-m)/T;Q.lerp(J,C)}else if(J.z>m){const T=J.z-Q.z,C=(J.z-m)/T;J.lerp(Q,C)}Q.applyMatrix4(s),J.applyMatrix4(s),Q.multiplyScalar(1/Q.w),J.multiplyScalar(1/J.w),Q.x*=a.x/2,Q.y*=a.y/2,J.x*=a.x/2,J.y*=a.y/2,tt.start.copy(Q),tt.start.z=0,tt.end.copy(J),tt.end.z=0;const u=tt.closestPointToPointParameter(ie,!0);tt.at(u,He);const w=Bt.lerp(Q.z,J.z,u),x=w>=-1&&w<=1,S=ie.distanceTo(He)<vt*.5;if(x&&S){tt.start.fromBufferAttribute(i,h),tt.end.fromBufferAttribute(l,h),tt.start.applyMatrix4(f),tt.end.applyMatrix4(f);const T=new H,C=new H;pt.distanceSqToSegment(tt.start,tt.end,C,T),o.push({point:C,pointOnLine:T,distance:pt.origin.distanceTo(C),object:e,face:null,faceIndex:h,uv:null,uv1:null})}}}class Jo extends Y{constructor(t=new bn,o=new Oe({color:Math.random()*16777215})){super(t,o),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,o=t.attributes.instanceStart,s=t.attributes.instanceEnd,n=new Float32Array(2*o.count);for(let f=0,r=0,i=o.count;f<i;f++,r+=2)je.fromBufferAttribute(o,f),We.fromBufferAttribute(s,f),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+je.distanceTo(We);const a=new ve(n,2,1);return t.setAttribute("instanceDistanceStart",new zt(a,1,0)),t.setAttribute("instanceDistanceEnd",new zt(a,1,1)),this}raycast(t,o){const s=this.material.worldUnits,n=t.camera;n===null&&!s&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=t.params.Line2!==void 0&&t.params.Line2.threshold||0;pt=t.ray;const f=this.matrixWorld,r=this.geometry,i=this.material;vt=i.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),Ht.copy(r.boundingSphere).applyMatrix4(f);let l;if(s)l=vt*.5;else{const m=Math.max(n.near,Ht.distanceToPoint(pt.origin));l=ke(n,m,i.resolution)}if(Ht.radius+=l,pt.intersectsSphere(Ht)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),Wt.copy(r.boundingBox).applyMatrix4(f);let c;if(s)c=vt*.5;else{const m=Math.max(n.near,Wt.distanceToPoint(pt.origin));c=ke(n,m,i.resolution)}Wt.expandByScalar(c),pt.intersectsBox(Wt)!==!1&&(s?$o(this,o):Qo(this,n,o))}onBeforeRender(t){const o=this.material.uniforms;o&&o.resolution&&(t.getViewport(se),this.material.uniforms.resolution.value.set(se.z,se.w))}}class xn extends bn{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const o=t.length-3,s=new Float32Array(2*o);for(let n=0;n<o;n+=3)s[2*n]=t[n],s[2*n+1]=t[n+1],s[2*n+2]=t[n+2],s[2*n+3]=t[n+3],s[2*n+4]=t[n+4],s[2*n+5]=t[n+5];return super.setPositions(s),this}setColors(t){const o=t.length-3,s=new Float32Array(2*o);for(let n=0;n<o;n+=3)s[2*n]=t[n],s[2*n+1]=t[n+1],s[2*n+2]=t[n+2],s[2*n+3]=t[n+3],s[2*n+4]=t[n+4],s[2*n+5]=t[n+5];return super.setColors(s),this}setFromPoints(t){const o=t.length-1,s=new Float32Array(6*o);for(let n=0;n<o;n++)s[6*n]=t[n].x,s[6*n+1]=t[n].y,s[6*n+2]=t[n].z||0,s[6*n+3]=t[n+1].x,s[6*n+4]=t[n+1].y,s[6*n+5]=t[n+1].z||0;return super.setPositions(s),this}fromLine(t){const o=t.geometry;return this.setPositions(o.attributes.position.array),this}}class ts extends Jo{constructor(t=new xn,o=new Oe({color:Math.random()*16777215})){super(t,o),this.isLine2=!0,this.type="Line2"}}const es=220,Ge=6e3,_t={forward:50,right:14,down:12},ns=5,os=300,ss=16765503,is=16777215,as=2,Ve=(e,t)=>({x:e.x-t.x,y:e.y-t.y,z:e.z-t.z}),rs=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,cs=(e,t,o)=>({x:e.x+t.x*o,y:e.y+t.y*o,z:e.z+t.z*o});function Ye(e){const t=Math.hypot(e.x,e.y,e.z)||1;return{x:e.x/t,y:e.y/t,z:e.z/t}}function ls(e,t,o){const s=o.flatMap(({attacker_id:n,t_ms:a,impact:f})=>{if(!f||n!==e.player_id||a<e.t_ms||a>e.t_ms+os)return[];const r=Ve(f,e.eye),i=rs(r,t);return i>0&&Math.hypot(...Object.values(Ve(r,cs({x:0,y:0,z:0},t,i))))<ns?[i]:[]});return s.length?Math.min(...s):null}function ds(e,t){const o=Math.hypot(t.x,t.y)||1;return{x:e.x+t.x*_t.forward-t.y/o*_t.right,y:e.y+t.y*_t.forward+t.x/o*_t.right,z:e.z+t.z*_t.forward-_t.down}}const Jt=64,Xe=new WeakMap,Zt=(e,t)=>e.index?.getX(t)??t;function fs(e){const t=Xe.get(e);if(t)return t;const o=e.getAttribute("position"),s=e.index?.count??o.count,n=new Float32Array(Math.ceil(s/3/Jt)*6);for(let a=0;a<n.length;a++)n[a]=a%6<3?1/0:-1/0;for(let a=0;a<s;a++){const f=Zt(e,a),r=Math.floor(a/3/Jt)*6;for(let i=0;i<3;i++){const l=o.getComponent(f,i);l<n[r+i]&&(n[r+i]=l),l>n[r+3+i]&&(n[r+3+i]=l)}}return Xe.set(e,n),n}function qe(e){e.updateMatrixWorld(!0);const t=[];e.traverse(c=>{if(!(c instanceof Y))return;const m=[c.material].flat();if(m.every(p=>p.transparent))return;const h=m.every(p=>p.side===In),g=c instanceof $t?c.count:1;for(let p=0;p<g;p++){const u=new Ft;c instanceof $t&&c.getMatrixAt(p,u),u.premultiply(c.matrixWorld),t.push({geometry:c.geometry,place:u,back:u.clone().invert(),oneSided:h})}});const o=new Ce,s=new Ce,n=new ne,[a,f,r,i,l]=Array.from({length:5},()=>new H);return(c,m)=>{o.set(c,m);let h=null;for(const{geometry:g,place:p,back:u,oneSided:w}of t){const x=g.getAttribute("position"),S=g.index?.count??x.count,T=fs(g);s.copy(o).applyMatrix4(u);for(let C=0;C*6<T.length;C++)if(n.min.fromArray(T,C*6),n.max.fromArray(T,C*6+3),!!s.intersectBox(n,l))for(let I=C*Jt*3;I<Math.min(S,(C+1)*Jt*3);I+=3){if(a.fromBufferAttribute(x,Zt(g,I)),f.fromBufferAttribute(x,Zt(g,I+1)),r.fromBufferAttribute(x,Zt(g,I+2)),!s.intersectTriangle(a,f,r,w,i))continue;const D=i.applyMatrix4(p).distanceTo(c);if(h&&D>=h.distance)continue;const F=Dn.getNormal(a,f,r,new H).transformDirection(p);h={distance:D,normal:F.dot(m)>0?F.negate():F}}}return h}}const re=e=>new H(e.x,e.y,e.z);function us(e,t){const o=new at(Le(t)[1]).getHex(),s=new Map(t.others?.map(({player:u})=>[u.player_id,new at(Qt(u.team)).getHex()])),n=new Set(t.other_shots),a=[...t.shots,...n].sort((u,w)=>u.t_ms-w.t_ms).flatMap(u=>{const w=u.player_id===t.subject_id,x=w&&!n.has(u)?Et(t.tracks[t.opponent_id],u.t_ms)?.position:null,S=x?Math.max(100,Math.hypot(x.x-u.eye.x,x.y-u.eye.y,x.z-u.eye.z)):Ge,T=w?u.hit===!1?is:ss:s.get(u.player_id)??o,C=u.directions.length>1;return u.directions.map(I=>{const D=Ye(I),F=new xn,V=[[C?6:12,.35,T],[C?2:3.5,1,w?T:16777215]].map(([ot,K,st])=>{const et=new Oe({color:st,linewidth:ot,transparent:!0,depthWrite:!1,fog:!1});et.depthTest=!w;const q=new ts(F,et);return q.visible=!1,q.frustumCulled=!1,e.add(q),{line:q,material:et,strength:K}});return{shot:u,mine:w,color:T,eye:re(rt(u.eye)),direction:re(rt(D)),hit:ls(u,D,t.hits),range:S,wall:null,followed:!1,geometry:F,layers:V}})}),f=new an(1,16),r=new rn(1,1.6,20),i=new Kt({color:725012,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),l=new Kt({polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),c=[new $t(f,i,a.length),new $t(r,l,a.length)],m=new Ft().makeScale(0,0,0);for(const u of c)u.frustumCulled=!1,u.count=0,a.forEach((w,x)=>u.setMatrixAt(x,m)),e.add(u);a.forEach((u,w)=>c[1].setColorAt(w,new at(u.color)));let h=null;const g=new H(0,0,1);function p(u,w){u.followed=!0,u.wall=h(u.eye,u.direction);const{wall:x}=u,T=x&&(u.hit===null||x.distance<u.hit)?new Ft().compose(u.eye.clone().addScaledVector(u.direction,x.distance).addScaledVector(x.normal,.4),new cn().setFromUnitVectors(g,x.normal),new H().setScalar(Math.max(2.5,x.distance*.002))):m;for(const C of c)C.setMatrixAt(w,T),C.instanceMatrix.needsUpdate=!0}return{setWalls(u){h=u;for(const w of a)w.followed=!1},update(u,w,x,S){let T=as;a.forEach((I,D)=>{const{shot:F,layers:V,geometry:ot,eye:K,direction:st}=I,et=(u-F.t_ms)/es,q=et>=0&&et<1;h&&!I.followed&&(q||T-- >0)&&p(I,D);for(const{line:W}of V)W.visible=q;if(!q)return;const ct=K.clone().addScaledVector(st,I.hit??I.wall?.distance??(h?Ge:I.range)),B=S(F)??re(rt(ds(F.eye,Ye(F.directions[0]))));B.lerp(ct,Math.max(0,(et-.25)/.75)**2*.9),ot.setPositions([...B.toArray(),...ct.toArray()]);for(const{material:W,strength:nt}of V)W.opacity=nt*(1-et)**.7,W.resolution.set(w,x)});const C=a.findIndex(I=>I.shot.t_ms>u);for(const I of c)I.count=C<0?a.length:C},dispose(){for(const{geometry:u,layers:w}of a){u.dispose();for(const{material:x}of w)x.dispose()}for(const u of[f,r,i,l,...c])u.dispose()}}}const kt={deep:"#0a4a63",mid:"#1c93a8",bright:"#c8fbf4",rim:"#7ff0ea",rimStrength:.7,bend:.12,top:"crest",layers:[["water",.28,.2,.05,-.16],["water",.17,.11,-.04,-.09]],mix:[.75,.55,.3]},Lt={deep:"#0b2410",mid:"#2f8a2c",bright:"#b6f25a",rim:"#8be04a",rimStrength:.5,bend:.2,top:"wisp",layers:[["clouds",.16,.12,.03,-.05],["swirl",.22,.16,-.03,-.08]],mix:[.55,.35,.5]},ce={deep:"#c22a06",mid:"#ff8416",bright:"#fff0a0",bend:.1,top:"flame",layers:[["fire",.45,.3,.02,-.75],["fire",.28,.2,-.03,-.5]],mix:[.5,.5,.2]},Ze={deep:"#6fb4cc",mid:"#b4e2ee",bright:"#ffffff",rim:"#ffffff",rimStrength:.6,bend:.02,layers:[["swirl",.22,.4,0,0],["clouds",.3,.6,0,0]],mix:[.6,.5,0]},wt=(e,t,o,s,n,a={})=>({deep:e,mid:t,bright:o,rim:s,rimStrength:.45,bend:.16,mix:[.6,.45,.25],layers:n,...a}),Rt={"High Tide":kt,Cove:{...kt,top:void 0},Reckoning:{...kt,top:void 0},"Storm Surge":{...kt,top:void 0},"Toxic Screen":Lt,"Poison Cloud":{...Lt,top:void 0},"Viper's Pit":{...Lt,top:void 0},"Snake Bite":{...Lt,deep:"#2a5a08",mid:"#6cc41e",bright:"#e6ff7a",top:void 0,layers:[["water",.5,.5,.05,.04],["clouds",.4,.4,-.04,.03]]},Blaze:ce,"Hot Hands":ce,Incendiary:ce,"Mosh Pit":{...Lt,deep:"#2c6b12",mid:"#8fe02c",bright:"#f4ff9a",top:void 0,layers:[["curls",.4,.4,.04,.03],["clouds",.3,.3,-.03,.02]]},"Barrier Orb":Ze,"Slow Orb":Ze,"Dark Cover":wt("#0c0a20","#2a2560","#7d74e8","#6a5fd0",[["veins",.12,.2,.05,-.01],["clouds",.1,.12,.03,.01]],{mix:[.45,.45,.35]}),Ruse:wt("#4a2a6e","#a45fc4","#ffc4ee","#f59be0",[["curls",.13,.16,.03,-.02],["clouds",.12,.14,-.03,.02]],{mix:[.35,.6,.15]}),Nebula:wt("#0e0828","#4a2596","#d9b8ff","#9a6bff",[["clouds",.11,.13,.02,.01],["swirl",.16,.2,-.02,.01]],{mix:[.4,.3,.5]}),"Sky Smoke":wt("#5a4238","#a8856c","#e8cdb0","#ffb070",[["clouds",.12,.14,.02,.01],["soft",.15,.15,-.02,.01]]),Cloudburst:wt("#8fa6b2","#cfdde2","#ffffff","#ffffff",[["wind",.1,.2,.12,0],["gust",.12,.16,.08,.02]],{mix:[.8,.35,0]}),"Cyber Cage":wt("#0d2c44","#2f86b4","#c4f2ff","#8fe0ff",[["gust",.2,.05,0,-.2],["clouds",.16,.1,.02,-.06]]),Waveform:wt("#241a5c","#7a62dc","#e2d6ff","#a890ff",[["curls",.12,.28,.05,0],["wind",.1,.16,.06,0]],{mix:[.4,.5,.15]}),"Barrier Mesh":{deep:"#1a5f8a",mid:"#58c4ff",bright:"#e8fbff",net:!0,layers:[["soft",.3,.3,.1,.2],["soft",.2,.2,-.1,.1]],mix:[.6,.6,0]}};Rt.Dissipate=Rt.Nebula;Rt.GravNet=Rt["Barrier Mesh"];function At(e){const t=Rt[e.ability];if(t)return t;const o=new at(qt(e)),s=(n,a)=>`#${o.clone().lerp(new at(a),n).getHexString()}`;return wt(s(.6,0),s(.1,0),s(.6,16777215),s(.4,16777215),[["clouds",.14,.14,.02,.02],["swirl",.2,.2,-.02,.01]])}const ps=`
attribute vec2 place;
varying vec2 vPlace;
varying vec3 vFacing;
varying vec3 vEye;
varying vec2 vMiddle;
varying float vSide;
#include <fog_pars_vertex>
void main() {
  vPlace = place;
  vMiddle = position.xz;
  vSide = uv.x;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  vFacing = normalMatrix * normal;
  vEye = -mvPosition.xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,hs=`
uniform sampler2D first, second, flow;
uniform vec4 firstMove, secondMove;
uniform vec3 deep, mid, bright, rim, blend;
uniform float seconds, bend, rimStrength, opacity, tall, disc;
varying vec2 vPlace;
varying vec3 vFacing;
varying vec3 vEye;
varying vec2 vMiddle;
varying float vSide;
#include <common>
#include <fog_pars_fragment>
void main() {
  vec2 pull = (texture2D(flow, vPlace * vec2(firstMove.x, 0.08) + seconds * 0.02).rg - 0.5) * bend;
  float a = texture2D(first, vPlace * firstMove.xy + seconds * firstMove.zw + pull).r;
  float b = texture2D(second, vPlace * secondMove.xy + seconds * secondMove.zw - pull).r;
  float value = a * blend.x + b * blend.y + a * b * blend.z;
  float glow = 0.0;
  #ifdef TALL
    float up = vPlace.y / tall;
    float ragged = texture2D(flow, vec2(vPlace.x * 0.11 + seconds * 0.05, seconds * 0.04)).r;
  #endif
  #ifdef CREST
    float left = tall - vPlace.y - (0.25 + 0.5 * ragged) - 0.3 * b;
    if (left < 0.0) discard;
    glow = smoothstep(0.45, 0.0, left) + 0.7 * smoothstep(0.5 + 0.4 * a, 0.0, vPlace.y);
    value += 0.12 * up;
  #endif
  #ifdef WISP
    float left = (1.0 - up) * 3.0 - (1.0 - value) * 1.2 - 0.5 * ragged;
    if (left < 0.0) discard;
    value *= 0.75 + 0.35 * up;
  #endif
  #ifdef FLAME
    // Hot at the foot, and only the brightest tongues reach the top.
    value = value + 0.5 * (1.0 - up) - 0.62 * up * up;
    #ifdef CARD
      // A tongue: widest low down, bending more towards its tip, so the card's own edges never show.
      float lean = vSide + 2.4 * (ragged - 0.5) * up;
      float wide = 0.45 + 1.1 * up - 1.55 * up * up;
      value += 0.25 - 1.1 * smoothstep(0.1, 1.0, abs(lean) / max(wide, 0.02)) + 0.5 * (a - 0.5) - 1.5 * smoothstep(0.7, 1.0, abs(vSide));
    #endif
    if (value < 0.3) discard;
    value = value * 0.95 - 0.2;
  #endif
  #ifdef DISC
    float out_ = length(vMiddle) / 100.0;
    float reach = disc - 0.35 * a;
    if (out_ > reach) discard;
    glow = smoothstep(0.22, 0.0, reach - out_);
  #endif
  #ifdef NET
    vec2 across = vec2(vPlace.x + vPlace.y, vPlace.x - vPlace.y) * 1.8;
    vec2 wire = abs(fract(across) - 0.5);
    float near = 0.5 - max(wire.x, wire.y);
    float width = 0.035 + fwidth(across.x) * 0.5;
    if (near > width) discard;
    glow = 1.0 - smoothstep(0.0, width, near);
  #endif
  vec3 color = mix(deep, mid, smoothstep(0.12, 0.55, value));
  color = mix(color, bright, max(smoothstep(0.6, 0.95, value), clamp(glow, 0.0, 1.0) * 0.85));
  float edge = 1.0 - abs(dot(normalize(vFacing), normalize(vEye)));
  color += rim * rimStrength * pow(edge, 3.0);
  gl_FragColor = vec4(color, opacity);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;function ms(e,t,{tall:o,card:s,disc:n,around:a}={}){const f=m=>a?Math.max(1,Math.round(m*a))/a:m,[r,i]=e.layers,l={};o&&e.top&&(l.TALL=l[e.top.toUpperCase()]=""),s&&(l.CARD=""),n&&(l.DISC=""),e.net&&(l.NET="");const c=e.opacity??1;return new Ee({vertexShader:ps,fragmentShader:hs,defines:l,side:Nt,fog:!0,transparent:c<1,depthWrite:c===1,uniforms:{...Pe.clone(Dt.fog),first:t.uniform(r[0]),second:t.uniform(i[0]),flow:t.uniform("flow"),firstMove:{value:new bt(f(r[1]),r[2],r[3],r[4])},secondMove:{value:new bt(f(i[1]),i[2],i[3],i[4])},deep:{value:new at(e.deep)},mid:{value:new at(e.mid)},bright:{value:new at(e.bright)},rim:{value:new at(e.rim??"#000000")},rimStrength:{value:e.rim?e.rimStrength??.5:0},blend:{value:new H(...e.mix)},bend:{value:e.bend??0},seconds:{value:0},opacity:{value:c},tall:{value:o??1},disc:{value:n??0}}})}function It(e,t){const o=e.getAttribute("position"),s=new Float32Array(o.count*2);for(let n=0;n<o.count;n++)s.set(t(n,o),n*2);return e.setAttribute("place",new Ot(s,2)),e}function R([e,t,o],[s,n,a],f=0){return new Ut(1,20,14).scale(s,n,a).rotateZ(f).translate(e,t,o)}function Z(e,t,o,s=o){const[n,a]=[new H(...e),new H(...t)],f=a.clone().sub(n),r=new Bn(s,o,f.length(),12,1,!0).applyQuaternion(new cn().setFromUnitVectors(new H(0,1,0),f.normalize())).translate(...n.clone().add(a).multiplyScalar(.5).toArray());return ln([r,R(e,[o,o,o]),R(t,[s,s,s])])}function te([e,t,o],s,n,a=0){return new Un(s,n,10).rotateZ(a).translate(e,t,o)}function _e([e,t,o],[s,n,a]){return new dn(s,n,a).translate(e,t,o)}function G(e,t){const o=ln(e);return new Y(It(o,(s,n)=>[(n.getX(s)+n.getZ(s)*.5)/25,n.getY(s)/25]),t)}function le({size:e,drop:t,ears:o,tail:s,bulk:n=1}){return({skin:a,light:f})=>{const r=new X,i=40,l=[R([20,i+8,0],[25,16*n,13*n],.12),R([-6,i+8,0],[26,12.5*n,11*n]),R([-28,i+8,0],[17,14*n,12*n]),Z([30,i+12,0],[48,i+27,0],11*n,8.5*n),R([53,i+29,0],[13,10,9.5]),Z([60,i+27,0],[73,i+23,0],6.5,4.2),Z([57,i+20,0],[69,i+17,0],4,2.6),Z([-40,i+13,0],[-40-s*.6,i+20,0],5,3.4),Z([-40-s*.6,i+20,0],[-40-s,i+10,0],3.4,1)];if(o!=="none")for(const h of[-1,1])l.push(te([47,i+(o==="long"?44:41),h*6.5],4.5,o==="long"?18:10,.25));r.add(G(l,a),G([-1,1].map(h=>R([62,i+32,h*5.5],[2.2,1.7,1.8])),f));const c=[[24,1],[24,-1],[-28,1],[-28,-1]].map(([h,g],p)=>{const u=new X;u.position.set(h,i+2,g*8*n);const w=p>1,x=w?[6,-17,0]:[-3,-18,0],S=w?[-6,-31,0]:[0,-34,0];return u.add(G([Z([0,0,0],x,w?9:7.5,5),Z(x,S,4.6,3.2),Z(S,[w?1:3,-38.5,0],3.2,3.4)],a)),r.add(u),u}),m=new X;return r.position.y=-t,r.scale.setScalar(e),m.add(r),{object:m,top:e*110-t,stride:(h,g)=>{const p=Math.min(.7,g/750);c.forEach((u,w)=>{u.rotation.z=Math.sin(h/60+(w===0||w===3?0:Math.PI))*p}),r.position.y=-t+Math.abs(Math.sin(h/60))*p*7*e}}}}function gs(e,t){return o=>{const s=new X;s.add(...t(o));const n=e.map(([a,f,r])=>{const i=G([_e([0,0,0],[24,.8,2.6]),_e([0,0,0],[2.6,.8,24])],o.metal);i.position.set(a,f,r);const l=new Y(new Te(13.5,1.3,8,28).rotateX(Math.PI/2).translate(a,f,r),o.metal);return s.add(i,l),i});return{object:s,top:45,stride:a=>{for(const f of n)f.rotation.y=a/18}}}}const ws=gs([[2,5,27],[2,5,-27]],({skin:e,light:t,metal:o})=>[G([R([0,0,0],[20,9,12]),R([-20,1,0],[12,5,6]),Z([0,3,10],[2,5,20],2.5),Z([0,3,-10],[2,5,-20],2.5)],e),G([Z([12,-7,5],[22,-7,5],1.6),Z([12,-7,-5],[22,-7,-5],1.6)],o),G([R([18,1,0],[4,4,4])],t)]),ys=({skin:e,light:t,metal:o})=>{const s=new X;s.add(G([R([0,0,0],[21,8,14]),R([15,2,0],[9,7,9])],e),G([R([22,3,4],[2.4,2.4,2.4]),R([22,3,-4],[2.4,2.4,2.4])],t));const n=[[12,1],[12,-1],[-12,1],[-12,-1]].map(([a,f])=>{const r=G([Z([0,0,0],[a*.5,9,f*14],2.6,2),Z([a*.5,9,f*14],[a*.9,-14,f*21],2,1.2)],o);return r.position.set(a,0,f*9),s.add(r),r});return{object:s,top:45,stride:(a,f)=>n.forEach((r,i)=>{r.rotation.y=Math.sin(a/50+i*1.7)*Math.min(.35,f/900)})}},vs=e=>({skin:t,light:o,metal:s})=>{const n=new X,a=-50;n.add(G([R([4,a+26,0],[21,13,13]),Z([0,a+17,-20],[0,a+17,20],4),te([-4,a+44,7],4.5,14,.25),te([-4,a+44,-7],4.5,14,.25)],t),G([R([22,a+30,6],[3,3.5,3.5]),R([22,a+30,-6],[3,3.5,3.5])],o));const f=[22,-22].map(r=>{const i=G([new Te(13,5,10,28),...[0,1,2].map(l=>_e([0,0,0],[22,3.5,5]).rotateZ(l*Math.PI/3))],s);return i.position.set(0,a+18,r),n.add(i),i});return{object:n,top:a+75,stride:(r,i)=>{for(const l of f)l.rotation.z=i>20?-r/45:0}}},Ke=(e,t)=>({skin:o,light:s})=>{const n=new X;n.scale.setScalar(e),n.position.y=-t;const a=new X;a.add(n),n.add(G([R([0,34,0],[20,18,19]),R([-3,18,0],[13,12,12]),R([-6,50,12],[7,11,4],.4),R([-6,50,-12],[7,11,4],.4),Z([4,20,13],[14,22,17],3.5,2.6),Z([4,20,-13],[14,22,-17],3.5,2.6)],o),G([R([16,38,7.5],[4,5.5,4.5]),R([16,38,-7.5],[4,5.5,4.5])],s));const f=[7,-7].map(r=>{const i=G([Z([0,0,0],[1,-9,0],5,4),R([4,-10,0],[7,3,4.5])],o);return i.position.set(-2,13,r),n.add(i),i});return{object:a,top:80*e-t,stride:(r,i)=>f.forEach((l,c)=>{l.rotation.z=Math.sin(r/55+c*Math.PI)*Math.min(.9,i/500)})}},bs=({skin:e,light:t})=>{const o=new X,s=G([0,1,2].map(n=>new Te(17,2.6,8,16,1.7).rotateZ(n*Math.PI*2/3)),e);return o.add(s,G([R([0,0,0],[7,7,7])],t)),{object:o,top:45,stride:n=>{s.rotation.z=-n/160}}},de={Trailblazer:{look:mt("#1c5b3a","#3fbf78","#d8ffd0","#a8ffc4"),light:"#f6ffb8",build:le({size:1.05,drop:50,ears:"short",tail:46})},Seekers:{look:mt("#1c5b3a","#3fbf78","#d8ffd0","#a8ffc4"),light:"#f6ffb8",build:Ke(.75,80)},Prowler:{look:mt("#0a0912","#2a2046","#8f6ae0","#7a5ae0"),light:"#d6b8ff",build:le({size:1,drop:50,ears:"long",tail:58,bulk:.85})},Wingman:{look:mt("#8a9a10","#d6e82c","#fdffb0","#f4ff8a"),light:"#20301c",build:Ke(.85,50)},Thrash:{look:mt("#1a5a6a","#38c0c8","#d0fff4","#8affee"),light:"#ffe04a",build:le({size:1.15,drop:60,ears:"none",tail:62,bulk:1.35})},"Owl Drone":{look:mt("#24405c","#4f86b4","#d8efff","#9fd4ff"),light:"#7fe0ff",build:ws},"Stealth Drone":{look:mt("#5a3a18","#c07a34","#ffe0b0","#ffc070"),light:"#ff8a3c",build:ys},"Boom Bot":{look:mt("#8a3a08","#f08a1c","#fff0b0","#ffc060"),light:"#fff4c0",build:vs()},GATECRASH:{look:mt("#1c2a9c","#4a6aff","#d8e4ff","#9ab4ff"),light:"#e8f0ff",build:bs}};function mt(e,t,o,s){return{deep:e,mid:t,bright:o,rim:s,rimStrength:.55,bend:.08,mix:[.45,.5,.1],layers:[["water",.3,.3,0,0],["clouds",.35,.35,0,0]]}}function xs(e,t){const o=new X;o.add(G([R([0,0,0],[17,5.5,5.5]),R([16,3,0],[6.5,5.5,5]),te([25,2,0],2.4,9,-Math.PI/2),R([-20,0,0],[11,1.4,6.5])],e),G([R([19,5,3.6],[1.2,1.2,1.2]),R([19,5,-3.6],[1.2,1.2,1.2])],t));const s=[1,-1].map(n=>{const a=G([R([0,0,n*16],[9,1.6,18]),R([-6,0,n*36],[7,1.1,15])],e);return o.add(a),{wing:a,side:n}});return{object:o,top:30,stride:n=>{for(const{wing:a,side:f}of s)a.rotation.x=-f*(.15+.45*Math.sin(n/45))}}}const Ss=["water","fire","clouds","wind","gust","veins","flow","swirl","curls","soft"],Ms=(e=ro)=>`${e?"":"/api"}/geometry/abilities.glb`,gt=128;function _s(e,t,o,s){const n=(h,g)=>{const p=Math.sin((h%o+o)%o*127.1+(g%o+o)%o*311.7+s*74.7)*43758.5453;return p-Math.floor(p)},[a,f]=[e*o,t*o],[r,i]=[Math.floor(a),Math.floor(f)],l=h=>h*h*(3-2*h),[c,m]=[l(a-r),l(f-i)];return(n(r,i)*(1-c)+n(r+1,i)*c)*(1-m)+(n(r,i+1)*(1-c)+n(r+1,i+1)*c)*m}function Sn(e){return e.wrapS=e.wrapT=Fn,e.colorSpace=Nn,e.anisotropy=4,e}function As(e){const t=new Uint8Array(gt*gt*4);for(let s=0;s<gt;s++)for(let n=0;n<gt;n++){const a=f=>255*[4,8,16].reduce((r,i,l)=>r+_s(n/gt,s/gt,i,e+f+l*9)/2**(l+1),.06);t.set([a(0),a(31),a(57),255],4*(s*gt+n))}const o=Sn(new fn(t,gt,gt));return o.magFilter=un,o.minFilter=Rn,o.generateMipmaps=!0,o.needsUpdate=!0,o}function zs(e,t){const o=new Map,s=[],n=new Map;return{ready:t?Promise.resolve():To(Ms(),e).catch(()=>null).then(f=>{f?.scene.traverse(r=>{const i=r instanceof Y&&r.material.map;i&&n.set(r.name,Sn(i.clone()))});for(const[r,i]of o)i.value=n.get(r)??i.value}),uniform(f){let r=o.get(f);if(!r){let i=n.get(f);i||s.push(i=As(Ss.indexOf(f))),o.set(f,r={value:i})}return r},dispose(){for(const f of[...s,...n.values()])f.dispose()}}}function Es(){const t=new Uint8Array(16384);for(let s=0;s<64;s++)for(let n=0;n<64;n++){const a=Math.min(1,Math.hypot(n-31.5,s-31.5)/32);t.set([255,255,255,255*(1-a)**2],4*(s*64+n))}const o=new fn(t,64,64);return o.magFilter=o.minFilter=un,o.needsUpdate=!0,o}const fe=4,Ps=34,ue=300,$e=300,Qe=260,Ts=.18,Je=new Set(["Hot Hands","Incendiary"]),Ls=new Set(["High Tide"]),Os=400,Gt=150,pe=120,tn="Vandal",Cs=324;function Is(e,t,{utility:o,catalog:s,players:n=[]},a,f){const r=new X;e.add(r);const i=zs(a,f),l=[i.ready],c=[];let m=!1;const h=new Map,g=Es(),p=new Set,u=new Map,w=new Map,x=d=>(p.add(d),d),S=(d,v,y)=>{const b=x(ms(v,i,y));return h.set(b,d.start_ms),w.set(b,v.opacity??1),b},T=(d,v)=>{const y=new we(x(new ye({map:g,color:d,transparent:!0,blending:jn,depthWrite:!1,fog:!1})));return y.scale.setScalar(v),y},C=(d,v)=>{const y=x(new ge({color:d,roughness:1,side:Nt,transparent:v<1,opacity:v,depthWrite:v===1}));return w.set(y,v),y},I=(d,v=1)=>x(new Kt({color:d,transparent:!0,opacity:v,depthWrite:!1,fog:!1,side:Nt})),D=d=>{const v=n.find(_=>_.player_id===d.player_id)?.agent,y=s&&po(s,v,d.slot)?.icon;if(!y)return null;let b=u.get(y);b||(b=new Wn().load(y),b.colorSpace=ze,u.set(y,b));const z=new we(x(new ye({map:b,transparent:!0,depthWrite:!1,fog:!1})));return z.scale.setScalar(Ps),z},F=(d,v)=>{const y=rt(v);d.position.set(y.x,y.y,y.z)},V=[];for(const d of o?.items??[]){const v=co(d);if(v<=t.start_ms||d.start_ms>t.end_ms)continue;const y=ot(d);y&&(y.object.visible=!1,r.add(y.object),V.push({item:d,until:v,...y}))}function ot(d){const v=qt(d);if(d.line)return ct(d);if(d.size)return B(d);if(d.cells)return q(d);switch(d.kind){case"smoke":return K(d);case"fire":case"field":return d.radius?st(d,v):St(d);case"blast":return W(d,v);case"projectile":case"flash":return nt(d,v);case"summon":return lt(d,v);default:return St(d)}}function K(d){const v=d.radius??$e,y=v/100,b=2*Math.PI*y,z=new Ut(v,64,40),_=z.getAttribute("uv");It(z,L=>[_.getX(L)*b,_.getY(L)*Math.PI*y]);const E=new Y(z,S(d,At(d),{around:b}));return F(E,d.at),{object:E,update:L=>E.scale.setScalar(Math.max(.05,Math.min(1,(L-d.start_ms)/ue,(d.end_ms-L)/ue)))}}function st(d,v){const y=new X,b=d.radius,z=new an(b,64).rotateX(-Math.PI/2),_=new Y(It(z,(E,L)=>[L.getX(E)/100,L.getZ(E)/100]),S(d,{...At(d),opacity:.8},{disc:b/100}));if(_.position.y=fe,y.add(_),d.kind==="fire"&&Je.has(d.ability)){const E=Math.round((b/100)**2*3),L=Array.from({length:E},(U,P)=>{const O=b*.95*Math.sqrt((P+.5)/E);return[O*Math.cos(P*2.39996),0,O*Math.sin(P*2.39996)]});y.add(et(d,L).object)}else{const E=new Y(new rn(b-8,b,48,1).rotateX(-Math.PI/2),I(v,lo(d)?.3:.9));E.position.y=fe+1,y.add(E)}return F(y,d.at),{object:y}}function et(d,v){const y=[],b=[],z=[];v.forEach(([E,L,U],P)=>{for(const O of[P*1.3,P*1.3+Math.PI/2]){const[N,M]=[Math.cos(O)*Gt/2,Math.sin(O)*Gt/2];for(const[A,j]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])y.push(E+A*N,L+j*pe,U+A*M),b.push(P*.37+O+A*Gt/200,j*pe/100),z.push(A,j)}});const _=new Xt;return _.setAttribute("position",new yt(y,3)),_.setAttribute("place",new yt(b,2)),_.setAttribute("uv",new yt(z,2)),_.computeVertexNormals(),{object:new Y(_,S(d,At(d),{tall:pe/100,card:!0})),show:E=>_.setDrawRange(0,E*12)}}function q(d){const v=[...d.cells].sort((P,O)=>P.t_ms-O.t_ms),y=[],b=v.map(P=>{const O=N=>[P.hull[N][0],P.z+fe,P.hull[N][1]];for(let N=2;N<P.hull.length;N++)y.push(...O(0),...O(N-1),...O(N));return y.length/3}),z=new Xt;z.setAttribute("position",new yt(y,3)),z.computeVertexNormals(),It(z,(P,O)=>[O.getX(P)/100,O.getZ(P)/100]);const _=new X;_.add(new Y(z,S(d,{...At(d),opacity:.85})));const E=[],L=[];if(Je.has(d.ability))for(const P of v){const O=M=>P.hull.reduce((A,j)=>A+j[M],0)/P.hull.length,N=[O(0),P.z,O(1)];E.some(M=>Math.hypot(M[0]-N[0],M[2]-N[2])<Gt*.4)||(E.push(N),L.push(P.t_ms))}const U=E.length?et(d,E):null;return U&&_.add(U.object),{object:_,update:P=>{z.setDrawRange(0,b[v.filter(O=>O.t_ms<=P).length-1]??0),U?.show(L.filter(O=>O<=P).length)}}}function ct(d){const v=d.line,y=d.height??300,b=Ls.has(d.ability)?Os:0,z=[],_=[];let E=0;for(let P=1;P<v.length;P++){const[O,N]=[v[P-1],v[P]],M=E+Math.hypot(N[1]-O[1],N[2]-O[2])/100;for(const[A,j,k]of[[O,E,-b],[N,M,-b],[N,M,y],[O,E,-b],[N,M,y],[O,E,y]])z.push(A[1],A[3]+k,A[2]),_.push(j,(k+b)/100);E=M}const L=new Xt;return L.setAttribute("position",new yt(z,3)),L.setAttribute("place",new yt(_,2)),L.computeVertexNormals(),{object:new Y(L,S(d,At(d),{tall:(y+b)/100})),update:P=>L.setDrawRange(0,fo(d,P)?6*Math.max(0,v.filter(O=>O[0]<=P).length-1):0)}}function B(d){const[v,y,b]=d.size,z=new dn(y,b,v,2,5,5).translate(0,b/2,0),_=z.getAttribute("position");for(let U=0;U<_.count;U++){const[P,O,N]=[_.getX(U),_.getY(U),_.getZ(U)],M=Math.sin(O*.071+N*.093+d.at.x)*Math.cos(N*.057-O*.041+d.at.y),A=Math.abs(N)<v/2-1;_.setX(U,P*(1+.3*M)),O>b-1&&_.setY(U,O-(A?8:26)-10*M)}const E=z.toNonIndexed();E.computeVertexNormals(),It(E,(U,P)=>[(P.getZ(U)+P.getX(U))/100+d.at.x,P.getY(U)/100]),z.dispose();const L=new Y(E,S(d,At(d)));return F(L,d.at),Ct(L,d.yaw??0),{object:L,update:U=>L.scale.setY(Math.max(.05,Math.min(1,(U-d.start_ms)/ue)))}}function W(d,v){const y=I(v,.3),b=new Y(new Ut(d.radius??$e,32,20),y);return F(b,d.at),{object:b,update:z=>{const _=(z-d.start_ms)/Math.max(1,d.end_ms-d.start_ms);b.scale.setScalar(Math.min(1,.2+2*_)),y.opacity=.35*(1-_)}}}function nt(d,v){const y=new X,b=new X,z=d.ability==="Guiding Light"?xs(S(d,de.Trailblazer.look),I(de.Trailblazer.light)):null;b.add(z?.object??new Y(new Ut(5,16,12),I("#ffffff")),T(v,z?60:46));const _=T("#ffffff",Qe*2);return y.add(b,_),{object:y,update:E=>{const L=Tt(d,d.pop_ms!==void 0?Math.min(E,d.pop_ms):E);F(y,L),Ct(y,L.yaw),z?.stride?.(E,0);const U=uo(d,E);_.visible=U!==null,b.visible=d.pop_ms===void 0||E<d.pop_ms,U!==null&&(_.scale.setScalar(Qe*2*(.4+.6*U)),_.material.opacity=1-U)}}}function lt(d,v){const y=new X;if(d.ability==="FAKEOUT")return xt(d,y);const b=de[d.ability],z=b?.build({skin:S(d,b.look),light:I(b.light),metal:C("#4a5258",1)});z&&y.add(z.object);const _=D(d);return _?(_.position.y=z?.top??0,y.add(_)):z||y.add(new Y(new Ie(18),C(v,1))),{object:y,update:E=>{const L=Tt(d,E);F(y,L),Ct(y,L.yaw),z?.stride?.(E,dt(d,E))}}}const dt=(d,v)=>{const[y,b]=[Tt(d,v),Tt(d,Math.max(d.start_ms,v-100))];return Math.hypot(y.x-b.x,y.y-b.y)*10};function xt(d,v){const y=D(d);y&&(y.position.y=120,v.add(y));let b=null;const z=hn();f||l.push(yn("Yoru",[tn],a,z).catch(()=>null).then(L=>{if(m)return L?.dispose();L&&(b=L,c.push(L),v.add(L.object))}));const _=xe(C(qt(d),1));v.add(_);const E=L=>{const{x:U,y:P,z:O,yaw:N}=Tt(d,L);return{position:{x:U,y:P,z:O},yaw:N,pitch:0,eyeHeight:76}};return{object:v,update:(L,U)=>{const P=E(L);F(v,P.position),Ct(v,P.yaw),_.visible=!b,U?.(z,v.position);const O=dt(d,L),N=Lo({speed:O,heading:0,crouch:0,aim:0});b?.pose({now:P,mix:N,step:(L-d.start_ms)*O/1e3/Cs%1,sinceAir:0,crouch:0,kick:0,reload:null},tn)}}}function St(d){const v=D(d)??new Y(new Ie(10),C(qt(d),1));return F(v,d.at),{object:v}}return{ready:Promise.all(l),update(d,v,y){for(const[b,z]of h)b.uniforms.seconds.value=(d-z)/1e3;for(const[b,z]of w){const _=v?Math.min(z,Ts):z;b.opacity!==_&&(b.opacity=_,b instanceof Ee&&(b.uniforms.opacity.value=_),b.transparent=_<1,b.depthWrite=_===1,b.needsUpdate=!0)}for(const{item:b,until:z,object:_,update:E}of V)_.visible=d>=b.start_ms&&d<z,_.visible&&E?.(d,y)},dispose(){m=!0;for(const d of c)d.dispose();i.dispose(),g.dispose();for(const d of p)d.dispose();for(const d of u.values())d.dispose()}}}const Ds=400,Mn=80,Us=1,Bs=16,Fs=50,Ns=12;function Rs(e,t,o){const s=new Uint8Array(t*o);for(let n=0;n<s.length;n++)s[n]=e[n*4+3]>=128?1:0;return{width:t,height:o,inside:s}}function js(e){const{width:t,height:o,inside:s}=e,n=(l,c)=>l>=0&&c>=0&&l<t&&c<o&&s[c*t+l]===1,a=[[1,0],[0,1],[-1,0],[0,-1]],f=(l,c,m)=>m===0?n(l,c)&&!n(l,c-1):m===1?n(l-1,c)&&!n(l,c):m===2?n(l-1,c-1)&&!n(l-1,c):n(l,c-1)&&!n(l-1,c-1),r=new Uint8Array((t+1)*(o+1)),i=[];for(let l=0;l<o;l++)for(let c=0;c<t;c++){if(!s[l*t+c]||!f(c,l,0)||r[l*(t+1)+c]&1)continue;const m=[];let[h,g,p]=[c,l,0],u=-1;for(;!(r[g*(t+1)+h]&1<<p);)r[g*(t+1)+h]|=1<<p,p!==u&&m.push([h,g]),u=p,h+=a[p][0],g+=a[p][1],p=[(p+1)%4,p,(p+3)%4].find(w=>f(h,g,w));i.push(m)}return i}function Ws(e){let t=0;return e.forEach(([o,s],n)=>{const[a,f]=e[(n+1)%e.length];t+=o*f-a*s}),Math.abs(t)/2}function Hs(e,t){if(e.length<4)return[...e];const o=r=>Math.hypot(r[0]-e[0][0],r[1]-e[0][1]),s=e.reduce((r,i,l)=>o(i)>o(e[r])?l:r,0),n=[...e,e[0]],a=new Set([0,s]),f=[[0,s],[s,e.length]];for(;f.length;){const[r,i]=f.pop(),[l,c]=[n[r],n[i]],m=Math.hypot(c[0]-l[0],c[1]-l[1])||1;let h=t,g=-1;for(let p=r+1;p<i;p++){const u=n[p],w=Math.abs((c[0]-l[0])*(u[1]-l[1])-(c[1]-l[1])*(u[0]-l[0]))/m;w>h&&([h,g]=[w,p])}g<0||(a.add(g),f.push([r,g],[g,i]))}return e.filter((r,i)=>a.has(i))}const en=[[1,0],[-1,0],[0,1],[0,-1]],ks=[[1,1],[1,-1],[-1,1],[-1,-1]];function Gs(e){const t=(r,i)=>`${r},${i}`,o=new Map(e.x.map((r,i)=>[t(r,e.y[i]),i])),s=(r,i)=>i.map(([l,c])=>o.get(t(e.x[r]+l,e.y[r]+c))).filter(l=>l!==void 0),n=new Set,a=[];for(let r=0;r<e.x.length;r++){if(n.has(r))continue;n.add(r);const i=[r];let l=0;for(const c of i)for(const m of s(c,en)){const h=e.z[c]-e.z[m];Math.abs(h)>Mn?l+=h:n.has(m)||(n.add(m),i.push(m))}(i.length>=Bs||l<=0)&&a.push(...i)}const f=new Set(a);return a.filter(r=>{const i=s(r,[...en,...ks]).filter(c=>f.has(c));return i.filter(c=>e.z[c]>=e.z[r]-Fs).length>1||i.length<3})}function Vs(e,t,o){const{cell:s}=o,n=Array.from({length:e.height},(p,u)=>Math.floor(be(t,0,(u+.5)/e.height).x/s)),a=Array.from({length:e.width},(p,u)=>Math.floor(be(t,(u+.5)/e.width,0).y/s)),f=Math.min(...n),r=Math.min(...a),i=Math.max(...n)-f+1,l=Math.max(...a)-r+1,c=new Uint8Array(i*l);for(let p=0;p<e.height;p++)for(let u=0;u<e.width;u++)e.inside[p*e.width+u]&&(c[(a[u]-r)*i+n[p]-f]=1);const m=new Float32Array(i*l).fill(NaN),h=[];if(Gs(o).forEach(p=>{const[u,w]=[o.x[p]-f,o.y[p]-r];if(u<0||w<0||u>=i||w>=l)return;const x=w*i+u;m[x]=o.z[p],h.push(x)}),!h.length)return null;const g=p=>{const u=[...h];for(let w=0;w<u.length;w++){const x=u[w],S=x%i;for(const T of[S>0?x-1:-1,S<i-1?x+1:-1,x-i,x+i])T<0||T>=m.length||!Number.isNaN(m[T])||!p(T)||(m[T]=m[x],u.push(T),h.push(T))}};g(p=>c[p]===1),g(()=>!0);for(let p=0;p<m.length;p++)c[p]||(m[p]=NaN);return{cell:s,firstX:f,firstY:r,columns:i,rows:l,z:m}}function ee(e,t,o){const[s,n]=[t-e.firstX,o-e.firstY];return s<0||n<0||s>=e.columns||n>=e.rows?NaN:e.z[n*e.columns+s]}function Ys(e,t,o){return ee(e,Math.floor(t/e.cell),Math.floor(o/e.cell))}function _n(e){const t=[],o=[],s=[],n=[];return{add(a,f){const r=t.length/3,i=rt({x:f[0],y:f[1],z:f[2]}),l=a.map(([p,u,w])=>rt({x:p,y:u,z:w}));for(const[p,u]of l.entries()){const[w,x]=a[p],{u:S,v:T}=ho(e,w,x);t.push(u.x,u.y,u.z),o.push(i.x,i.y,i.z),s.push(S,T)}const[c,m]=[[0,2],[1,3]].map(([p,u])=>({x:l[u].x-l[p].x,y:l[u].y-l[p].y,z:l[u].z-l[p].z})),g=(c.y*m.z-c.z*m.y)*i.x+(c.z*m.x-c.x*m.z)*i.y+(c.x*m.y-c.y*m.x)*i.z>=0?[0,1,2,0,2,3]:[0,2,1,0,3,2];n.push(...g.map(p=>r+p))},build:()=>({positions:new Float32Array(t),normals:new Float32Array(o),uvs:new Float32Array(s),indices:new Uint32Array(n)})}}function he(e,t,o,s,n){const a=ee(e,t,o);let f=0,r=0;for(const i of[t,t+2*s-1])for(const l of[o,o+2*n-1]){const c=ee(e,i,l);Math.abs(c-a)<=Mn&&(f+=c,r++)}return f/r}function Xs(e,t){const o=_n(t),{cell:s}=e;for(let n=0;n<e.rows;n++)for(let a=0;a<e.columns;a++){if(Number.isNaN(e.z[n*e.columns+a]))continue;const[f,r]=[e.firstX+a,e.firstY+n],i=(c,m)=>[(f+c)*s,(r+m)*s,he(e,f,r,c,m)];o.add([i(0,0),i(1,0),i(1,1),i(0,1)],[0,0,1]);const l=(c,m)=>{const h=ee(e,f+c,r+m);if(Number.isNaN(h))return;const g=[0,1].map(u=>{const w=c?i(1,u):i(u,1),x=c?he(e,f+1,r,0,u):he(e,f,r+1,u,0);return{here:w,there:[w[0],w[1],x]}});if(g.every(u=>Math.abs(u.here[2]-u.there[2])<1))return;const p=Math.sign(e.z[n*e.columns+a]-h)||1;o.add([g[0].here,g[1].here,g[1].there,g[0].there],[c*p,m*p,0])};l(1,0),l(0,1)}return o.build()}function qs(e){return js(e).filter(t=>Ws(t)>=Ns).map(t=>Hs(t,Us)).flatMap(t=>t.map((o,s)=>[o,t[(s+1)%t.length]]))}function Zs(e,t,o,s){const n=_n(o),a=(f,r)=>be(o,f/t.width,r/t.height);for(const[f,r]of e){const[i,l]=[r[0]-f[0],r[1]-f[1]],c=Math.hypot(i,l);if(!c)continue;const m=[-l/c*2,i/c*2];let[h,g]=[1/0,-1/0];const p=Math.ceil(c/4);for(let C=0;C<=p;C++){const I=a(f[0]+i*C/p+m[0],f[1]+l*C/p+m[1]),D=Ys(s,I.x,I.y);Number.isNaN(D)||(h=Math.min(h,D),g=Math.max(g,D))}if(h>g)continue;const[u,w]=[a(...f),a(...r)],x=a(f[0]+m[0],f[1]+m[1]),S=Math.hypot(x.x-u.x,x.y-u.y),T=g+Ds;n.add([[u.x,u.y,h],[w.x,w.y,h],[w.x,w.y,T],[u.x,u.y,T]],[(x.x-u.x)/S,(x.y-u.y)/S,0])}return n.build()}const Ks=13160660;function nn({positions:e,normals:t,uvs:o,indices:s},n){const a=new Xt;return a.setAttribute("position",new Ot(e,3)),a.setAttribute("normal",new Ot(t,3)),a.setAttribute("uv",new Ot(o,2)),a.setIndex(new Ot(s,1)),new Y(a,n)}function $s(e,t){const{asset:o,image:s}=e,n=document.createElement("canvas");n.width=s.naturalWidth,n.height=s.naturalHeight;const a=n.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.drawImage(s,0,0);const f=a.getImageData(0,0,n.width,n.height),r=Rs(f.data,f.width,f.height),i=Vs(r,o,t);if(!i)return null;const l=new Hn(s);l.flipY=!1,l.colorSpace=ze,l.anisotropy=8,l.needsUpdate=!0;const c=new De({map:l,alphaTest:.5,side:Nt}),m=new De({color:Ks,side:Nt}),h=new X;return h.add(nn(Xs(i,o),c),nn(Zs(qs(r),r,o,i),m)),h}const on=new WeakMap;function Qs({layer:e,terrain:t}){if(!e||!t)return null;let o=on.get(t);if(o===void 0){try{o=$s(e,t)}catch{o=null}on.set(t,o)}return o}const Js=100,An=150,ti=70.53,ei=90,sn=3359567,ni=35,oi=.9,si=650,ii=mn-100,ai=170,me=12178402,ri=6132676,Vt=e=>new H(e.x,e.y,e.z);function ci(e,t,o={layer:null,terrain:null},s={},n,a=null){const f=t.tracks[t.subject_id],r=t.tracks[t.opponent_id];if(!f?.t_ms.length||!r?.t_ms.length)throw new Error("The subject or opponent has no movement track.");const i=Oo();e.append(i.domElement);const l=new kn;l.background=new at(sn);const c=new Gn(ti,1,5,5e4),m=new Vn(12899554,2831936,1.5);l.add(m);const h=new Yn(16774890,1.5);h.position.set(.8,1,.35),l.add(h),l.fog=new Ue(sn,2500,9e3);const g=Et(f,t.start_ms),p=new Xn(2e4,100,8820643,5860215),u=rt({...g.position,z:g.position.z-Se});p.position.set(u.x,u.y,u.z),l.add(p);const w=new X;l.add(w);const x=us(w,t),S=Co();let T=null,C=null;const I=Io(new at(me),new at(ri));let D=!1;function F(M){T&&l.remove(T),T=M,l.add(T),p.visible=!1}const V=S?Promise.resolve(null):Do(t.map,i);async function ot(M){const A=bo(M.list,f,t.start_ms,t.end_ms),[j,k]=await Promise.all([M.get(A,i),M.light]);if(!j.length)return null;C=k;const $=new X;return $.add(...j.map(it=>it.clone())),$}async function K(){const M=Qs(o);M&&F(M.clone());const A=await V;let j=A&&await ot(A);if(!j&&!S&&!D){const it=await Fo(mo(t.map),i).catch(()=>null);it&&(C=No(it.scene),j=it.scene.clone())}if(D)return"grid";if(j)return j.scale.setScalar(Js),await i.compileAsync(j,c,l).catch(()=>{}),D?"grid":(F(j),x.setWalls(qe(j)),A&&A.sharpen(i),m.color.set(15923199),m.groundColor.set(10129280),m.intensity=3.6,h.intensity=2.6,l.background=new at(me),l.fog=new Ue(me,5e3,22e3),l.add(I),"detail");const k=go(t.map),$=k?await wo(k):null;if(D)return"grid";if($){const it=$.clone();F(it),x.setWalls(qe(it))}return $?"mesh":M?"stand-in":"grid"}const st=K(),et=({alive:M,track:A})=>{const j=M.at(-1)?.[1];return j!==void 0&&j<A.t_ms.at(-1)?{t_ms:j,clip:"deathBodyFrontLG"}:null},q=a?.victim_id===t.subject_id?a.t_ms:null,ct=[...t.shots,...t.other_shots??[]],B=M=>t.players.find(A=>A.player_id===M)??{player_id:M,agent:null,team:"unknown"},W=B(t.subject_id).team,nt=[],lt=Ne(l,{player:B(t.opponent_id),track:r,gear:{held:t.held,zoomed:t.zoomed,reloading:t.reloading,shots:ct},color:Le(t)[1],death:Uo(t,t.opponent_id,a)}),dt=new Map([[t.opponent_id,lt]]);for(const M of t.others??[]){const{player_id:A,team:j}=M.player,k=Qt(j),$=j===W&&j!=="unknown"?Yo(k,n?.get(A)):null;$&&nt.push($),dt.set(A,Ne(l,{player:M.player,track:M.track,gear:{held:{[A]:M.held},reloading:t.reloading,shots:ct},color:k,mark:$,alive:M.alive,death:et(M)}))}const xt=S?Promise.resolve():lt.load(i),St=(M,{track:A,alive:j})=>!M||yo(M,f,A,j,t.start_ms,t.end_ms),d=xt.then(async()=>{const M=(await V)?.list;S||D||await Promise.all((t.others??[]).filter(A=>St(M,A)).map(A=>dt.get(A.player.player_id).load(i)))}),v=S?null:Bo(i,t),y=new Kt({color:16777215}),b=new Ut(5,8,6),z=Is(l,t,s,i,S),_=t.hits.filter(M=>M.impact&&M.victim_id!==t.subject_id).map(M=>{const A=new Y(b,y);return A.position.copy(Vt(rt(M.impact))),w.add(A),{time:M.t_ms,object:A}}),E=new qn,L=M=>C?.probes.near(M)??wn,U=(M,A)=>gn(M,L(A),c);function P(M,A){const j=A.after??0,k=M+j,$=q!==null&&k>q?Bt.smoothstep(k-q,0,si):0,it=Et(f,$?q:k),zn=Bt.lerp(it.eyeHeight,ni-Se,$);c.position.copy(Vt(rt({...it.position,z:it.position.z+zn}))),c.lookAt(c.position.clone().add(Vt(vo(it.yaw,it.pitch*(1-$))))),$&&c.rotateZ($*oi),I.position.copy(c.position);const Pt=e.clientWidth,Mt=e.clientHeight;if(Pt&&Mt){c.aspect=Pt/Mt,c.zoom=A.zoom??1,c.updateProjectionMatrix(),c.updateMatrixWorld();const ht=v?.muzzle(k,c.aspect,A.sights),En=ht?c.position.clone().addScaledVector(new H(ht.x,ht.y,.5).unproject(c).sub(c.position).normalize(),ei):null;x.update(k,Pt,Mt,oe=>oe.player_id===t.subject_id?En?.clone()??null:dt.get(oe.player_id)?.muzzle(oe,A.opponentDelayMs)??null)}E.setFromProjectionMatrix(new Ft().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse));for(const ht of dt.values())ht.draw({time:k,delayMs:A.opponentDelayMs,xray:A.xray,camera:c,view:E,height:Mt,probes:C?.probes});z.update(k,A.xray,U);for(const ht of _)ht.object.visible=k>=ht.time&&k<ht.time+An;Pt&&Mt&&(i.setSize(Pt,Mt,!1),i.render(l,c),v&&!A.scope&&!$&&(v.shine(L(new H(c.position.x,c.position.y-ai,c.position.z)),c),v.draw(k,c.aspect,A.sights)))}function O(M){const A=Vt(rt(M)).applyMatrix4(c.matrixWorldInverse);return A.z>=-c.near?null:(A.applyMatrix4(c.projectionMatrix),{x:(A.x+1)/2*e.clientWidth,y:(1-A.y)/2*e.clientHeight})}function N(){D=!0;for(const M of dt.values())M.dispose();for(const M of nt)M.dispose();T?.removeFromParent(),l.traverse(M=>{M instanceof Y&&M.geometry.dispose()}),I.material.dispose(),I.geometry.dispose(),y.dispose(),x.dispose(),v?.dispose(),z.dispose(),Ro(i)}return{render:P,screen:O,dispose:N,mapKind:st,figureReady:xt,everyoneReady:d,handsReady:v?.ready??Promise.resolve(),sighted:M=>v?.sighted(M)??!1}}const pi=Object.freeze(Object.defineProperty({__proto__:null,AFTER_MS:ii,EFFECT_MS:An,createScene:ci},Symbol.toStringTag,{value:"Module"}));export{ii as A,An as E,ui as a,ci as c,Le as d,pi as s};
