(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var G,ou,su,cu,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:i||++ou,__i:-1,__u:0};return!i&&G.vnode&&G.vnode(a),a}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&x(e.__,e.__i+1)}function S(e){(8&e.__g||(e.__g|=8,su.push(e),i++))&&cu==G.debounceRendering||((cu=G.debounceRendering)||queueMicrotask)(C)}function C(){try{for(var e,t,n,r,o,s,c,l=1;su.length;)if(G.__k&&G.__k(),su.length>l&&su.sort(a),e=su.shift(),l=su.length,e&&8&e.__g&&(o=e.__P)&&(r=(t=e.__v).__e,s=[],c=[],(n=g({constructor:u},t)).__v=t.__v+1,G.vnode&&G.vnode(n),k(o,n,t,e.__n,o.namespaceURI,32&t.__u?[r]:null,s,r||x(t),32&t.__u,c),n.__v=t.__v,n.__.__k[n.__i]=n,j(s,n,c),t.__=t.__e=null,n.__e!=r))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(i=su.length)&&(cu||queueMicrotask)(C)}}function w(e,t,n,r,i,a,o,s,c,l,u){var p,h,g,_,v,y,b,x=r.__k||f;for(m(t)||(t=[t]),c=T(n,t,x,c,y=t.length),p=0;p<y;p++)(g=n.__k[p])!=null&&(h=~g.__i&&x[g.__i]||d,g.__i=p,b=k(e,g,h,i,a,o,s,c,l,u),_=g.__e,(h.ref!=g.ref||8&h.__u)&&(h.ref&&N(h.ref,null,g,h),g.ref&&u.push(g.ref,g.__c||_,g)),v||=_,!(4&g.__u)||g.__v&&c&&c==h.__e&&typeof g.type==`function`?typeof g.type==`function`&&b!==void 0?c=b:_&&(c=_.nextSibling):c=E(g,c,e,!h.__v),h.__&&(h.__=h.__e=null),g.__u&=-21);return n.__e=v,c}function T(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=D(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),re(s,s));return r}function E(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=E(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function D(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function O(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function ee(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||O(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||O(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=l[t]||(l[t]=te(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function te(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[o]==null)t[o]=c++;else if(t[o]<this.__a[e])return;return n(G.event?G.event(t):t)}}}function k(e,t,n,r,i,a,o,s,c,l){var d,p,m,h,v,S,C,T,E,D,O,ee,te,k,j,N,P,F,I=t.type;if(t.constructor!==u)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,p=a=[],d.nodeType==8?s=A(d,a):a.push(d),s=a[0]||s),(d=G.__b)&&d(t);e:if(typeof I==`function`){m=o.length;try{if(T=t.props,E=(d=I.prototype)&&d.render,D=(d=I.contextType)&&r[d.__c],O=d?D?D.props.value:d.__:r,(h=n.__c)?(t.__c=h,2&h.__g&&(h.__g|=1)):(E?t.__c=h=new I(T,O):(t.__c=h=new b(T,O),h.constructor=I,h.render=ie),D&&D.sub(h),h.state||(h.state={}),h.__n=r,h.__g|=8,h.__h=[],h.__k=[]),E&&(h.__s||(h.__s=h.state),I.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=g({},h.__s)),g(h.__s,I.getDerivedStateFromProps(T,h.__s)))),v=h.props,S=h.state,h.__v=t,n.__c){if(T!==v&&E&&!I.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(T,O),t.__v==n.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&!1===h.shouldComponentUpdate(T,h.__s,O)){t.__v!=n.__v&&(h.props=T,h.state=h.__s,h.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),f.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&o.push(h),s=x(n);break e}h.componentWillUpdate&&h.componentWillUpdate(T,h.__s,O),E&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(v,S,C)})}else E&&!I.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),E&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=O,h.props=T,h.__P=e,h.__g&=-5,ee=G.__r,te=E?1:25;do h.__g&=-9,ee&&ee(t),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--te);E&&(f.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(r=g({},r,h.getChildContext())),E&&n.__c&&h.getSnapshotBeforeUpdate&&(C=h.getSnapshotBeforeUpdate(v,S)),k=d&&d.type===y&&d.key==null?d.props.children:d,T.__P&&(d=s,i=(e=T.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&re(e,e)}),n.__k=null),s=n.__k&&x(n,0)),s=w(e,k,t,n,r,i,a,o,s,c,l),T.__P&&(t.__e=null,s=d),t.__u&=-161,p&&p.some(_),h.__h.length&&o.push(h),1&h.__g&&(h.__g&=-4)}catch(e){if(o.length=m,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(P=a.indexOf(s||void 0))||(P=a.length);(F=a[P-1])&&F.nodeType==8;)P--;for(;P<a.length;P++)if(F=a[P]){if(a[P]=null,j){if(F==N)break}else{if(F.nodeType!=8)break;F.data.startsWith(`$s`)&&(N=A(j=F))}}}if(!j){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;j=s}(d=A(j=t.__c.__z||(t.__c.__z=j)))?(t.__e=j,s=d):t.__e=s,s&&=s.nextSibling}else a&&a.some(_)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||ne(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),G.__e(e,t,n)}}else s=t.__e=M(n.__e,t,n,r,i,a,o,c,l,e);return(d=G.diffed)&&d(t),s}function A(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function ne(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(ne))}function j(e,t,n){for(var r=0;r<n.length;)N(n[r++],n[r++],n[r++]);G.__c&&G.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){G.__e(e,t.__v)}})}function M(e,t,n,r,i,a,o,s,c,l){var u,f,m,g,v,y,b,S,C=n.props||d,T=t.props,E=t.type;if(E==`svg`?i=`http://www.w3.org/2000/svg`:E==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((v=a[u])&&(E?v.localName==E:v.nodeType==3)){e=v,a[u]=null;break}}if(!e){if(S=l.ownerDocument||document,!E)return S.createTextNode(T);e=S.createElementNS(i,E,T.is?T:l),s&&=(G.__m&&G.__m(t,a),!1),a=null}if(E){if(l=E==`template`&&e.content||e,a=E==`textarea`&&T.defaultValue!=null?null:a&&h.call(l.childNodes),!s&&a)for(C={},u=0;u<e.attributes.length;u++)C[(v=e.attributes[u]).name]=v.value;for(u in C)v=C[u],u==`dangerouslySetInnerHTML`?m=v:u==`children`||u in T||u==`value`&&`defaultValue`in T||u==`checked`&&`defaultChecked`in T||ee(e,u,null,v,i);for(u in T)v=T[u],u==`children`?g=v:u==`dangerouslySetInnerHTML`?f=v:u==`value`?y=v:u==`checked`?b=v:s&&typeof v!=`function`||C[u]===v||ee(e,u,v,C[u],i);f?(s||m&&(f.__html==m.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(m&&(e.textContent=``),(E==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&p.test(E))&&(i=`http://www.w3.org/1999/xhtml`),w(l,g,t,n,r,i,a,o,a?a[0]:n.__k&&x(n,0),s,c),a&&a.some(_)),s&&E!=`textarea`||(u=`value`,E==`progress`&&y==null?e.removeAttribute(u):y==null||y===e[u]&&(E!=`progress`||y)||ee(e,u,y,C[u],i),u=`checked`,b!=null&&b!=e[u]&&ee(e,u,b,C[u],i))}else C===T||s&&e.data==T||(e.data=T);return e}function N(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){G.__e(e,n)}}function re(e,t,n){var r,i,a,o;if(G.unmount&&G.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||N(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){G.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&re(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=A(r,a=[]))&&(r==e.__e&&a.some(_),_(i),_(r)),_(e.__e)),e.__e=e.__c=e.__=null}function ie(e,t,n){return this.constructor(e,n)}G={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},ou=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),S(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),S(this))},b.prototype.render=y,su=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var P,F,I,ae=Object.is,oe=0,se=[],ce=[],L=G,le=L.__r,ue=L.diffed,de=L.__c,et=L.unmount;function tt(e){var t=P++;L.__h&&L.__h(F,t,oe||e),oe=0;var n=F.__H||(F.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function R(e){return oe=1,function(e,t,n){var r,i=tt(2);return i.t=e,i.__c||(i.__=[en(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);ae(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=F,F.__f||(F.__f=!0,F.shouldComponentUpdate=(r=F.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,ae(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}(en,e)}function nt(e,t){var n=tt(3);!L.__s&&dt(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,F.__H.__h.push(n))}function rt(e){return oe=5,function(e,t){var n=tt(7);return dt(n.__H,t)&&(n.__=e(),n.__H=t),n.__}(function(){return{current:e}},[])}function it(e){for(var t,n=[],r=function(){try{lt(t)}catch(r){e?L.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=ce.shift();)r();ce=n}function at(){var e;do for(it(1);e=se.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(lt),t.__h.some(ut),t.__h=[]}catch(n){t.__h=[],L.__e(n,e.__v)}}while(ce.length)}L.__k=it,L.__r=function(e){le&&le(e);var t=e.__c,n=t.__H;n&&(F==t?t.__h=[]:(n.__h.some(lt),n.__h.some(ut)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),F=t,P=0},L.diffed=function(e){ue&&ue(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&ct(se.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),F=null},L.__c=function(e,t){t.some(function(e){try{e.__h.some(lt),e.__h=e.__h.filter(function(e){return!e.__||ut(e)})}catch(t){e.__h=[function(){throw t}]}}),de&&de(e,t)},L.unmount=function(e){et&&et(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,ct(ce.push(r))}else lt(r)}catch(e){t=e}}),r.__H=void 0,t&&L.__e(t,r.__v))};var ot=typeof requestAnimationFrame==`function`;function st(e){var t=function(){clearTimeout(n),ot&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=ot&&requestAnimationFrame(t)}function ct(e){e!=1&&I==L.requestAnimationFrame||((I=L.requestAnimationFrame)||st)(at)}function lt(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function ut(e){e.__c=e.__()}function dt(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!ae(t,e[n])})}function en(e,t){return typeof t==`function`?t(e):t}var tn=[`H`,`C`,`G`,`I`],nn={H:`Dura`,C:`Saibro`,G:`Grama`,I:`Indoor`},rn={A:`Agressivo de fundo`,D:`Contra-atacante`,S:`Sacador`,T:`Completo`,V:`Saque e voleio`},z=function(e){return e[e.SP=0]=`SP`,e[e.SA=1]=`SA`,e[e.RT=2]=`RT`,e[e.FH=3]=`FH`,e[e.BH=4]=`BH`,e[e.SL=5]=`SL`,e[e.VO=6]=`VO`,e[e.TO=7]=`TO`,e[e.SPD=8]=`SPD`,e[e.STA=9]=`STA`,e[e.STR=10]=`STR`,e[e.FOC=11]=`FOC`,e[e.NRV=12]=`NRV`,e[e.TAC=13]=`TAC`,e}({}),an=[[`Saque, potência`,`Golpes`],[`Saque, precisão`,`Golpes`],[`Devolução`,`Golpes`],[`Forehand`,`Golpes`],[`Backhand`,`Golpes`],[`Slice`,`Golpes`],[`Voleio`,`Golpes`],[`Toque`,`Golpes`],[`Velocidade`,`Físico`],[`Resistência`,`Físico`],[`Força`,`Físico`],[`Foco`,`Mental`],[`Frieza`,`Mental`],[`Leitura tática`,`Mental`]],on=[.12,.08,.11,.15,.12,.03,.04,.03,.1,.06,.04,.05,.04,.03],sn=[`Campeão`,`Final`,`Semifinal`,`Quartas`,`Oitavas`,`R32`,`R64`,`R128`,`Quali, última rodada`,`Quali, 2ª rodada`,`Quali, 1ª rodada`,``,`Grupos`],cn=e=>`${e.first} ${e.last}`,B=`0|1|250|H|32|Brisbane|AUS
0|1|250|H|28|Hong Kong|HKG
0|1|CH125|H|32|Bengaluru|IND
0|1|CH125|H|32|Canberra|AUS
0|1|CH75|H|32|Nouméa|NCL
0|1|CH50|H|32|Nonthaburi 1|THA
0|1|CH50|I|32|Nottingham 1|GBR
0|1|M25|I|32|Hazebrouck|FRA
0|1|M25|C|32|Antalya 1|TUR
0|1|M25|H|32|Monastir 1|TUN
0|1|M25|I|32|Winston-Salem 1|USA
0|1|M15|H|32|Manacor 1|ESP
0|1|M15|I|32|Oslo|NOR
0|1|M15|H|32|Hurghada 1|EGY
1|1|250|H|28|Adelaide|AUS
1|1|250|H|28|Auckland|NZL
1|1|CH75|H|32|Nonthaburi|THA
1|1|CH50|C|32|Buenos Aires|ARG
1|1|CH50|I|32|Glasgow|GBR
1|1|M25|H|32|Chennai|IND
1|1|M25|C|32|Antalya 2|TUR
1|1|M25|H|32|Monastir 2|TUN
1|1|M25|I|32|Winston-Salem 2|USA
1|1|M25|C|32|Santiago 1|CHI
1|1|M15|H|32|Manacor 2|ESP
1|1|M15|I|32|Bressuire|FRA
1|1|M15|I|32|Cadolzburg|GER
1|1|M15|H|32|Hurghada 2|EGY
2|2|GS|H|128|Melbourne|AUS
2|1|CH100|I|32|Oeiras 1|POR
2|1|CH75|C|32|Itajaí|BRA
2|1|CH75|H|32|Soma Bay|EGY
2|1|CH50|H|32|Phan Thiết 1|VIE
2|1|M25|C|32|Antalya 3|TUR
2|1|M25|C|32|Santiago 2|CHI
2|1|M15|H|32|Hyderabad 1|IND
2|1|M15|H|32|Manacor 3|ESP
2|1|M15|C|32|Bagnoles-de-l'Orne|FRA
2|1|M15|H|32|Monastir 1|TUN
3|1|CH125|H|32|Manama|BRN
3|1|CH125|I|32|Quimper|FRA
3|1|CH100|C|32|Concepción|CHI
3|1|CH100|H|32|San Diego|USA
3|1|CH75|I|32|Oeiras|POR
3|1|CH50|H|32|Phan Thiết 2|VIE
3|1|M25|I|32|Glasgow|GBR
3|1|M25|I|32|Nußloch|GER
3|1|M15|H|32|Hyderabad 2|IND
3|1|M15|H|32|Zahra 1|KUW
3|1|M15|C|32|Antalya 1|TUR
3|1|M15|H|32|Sharm El Sheikh 1|EGY
3|1|M15|H|32|Monastir 2|TUN
3|1|M15|C|32|Nápoles 1|USA
3|1|M15|H|32|Huamantla 1|MEX
4|1|250|I|28|Montpellier|FRA
4|1|CH125|C|32|Rosario|ARG
4|1|CH75|H|32|Brisbane 1|AUS
4|1|CH75|I|32|Cleveland|USA
4|1|CH75|H|32|Tenerife 1|ESP
4|1|CH50|I|32|Cesenatico|ITA
4|1|CH50|I|32|Koblenz|GER
4|1|M25|I|32|Sheffield 1|GBR
4|1|M25|H|32|Monastir 3|TUN
4|1|M15|H|32|Zahra 2|KUW
4|1|M15|C|32|Jávea|ESP
4|1|M15|C|32|Antalya 2|TUR
4|1|M15|H|32|Sharm El Sheikh 2|EGY
4|1|M15|H|32|Monastir 3|TUN
4|1|M15|C|32|Palm Coast|USA
4|1|M15|H|32|Huamantla 2|MEX
5|1|500|I|32|Dallas|USA
5|1|500|I|32|Roterdã|NED
5|1|250|C|28|Buenos Aires|ARG
5|1|CH125|I|32|Pau|FRA
5|1|CH75|H|32|Brisbane 2|AUS
5|1|CH75|H|32|Tenerife 2|ESP
5|1|CH50|I|32|Baton Rouge|USA
5|1|CH50|H|32|Chennai|IND
5|1|M25|H|32|Vila Real de Santo António 1|POR
5|1|M25|C|32|Antalya 4|TUR
5|1|M25|H|32|Monastir 4|TUN
5|1|M15|C|32|Almoradi|ESP
5|1|M15|I|32|Oberhaching|GER
5|1|M15|H|32|Sharm El Sheikh 3|EGY
5|1|M15|H|32|Monastir 4|TUN
5|1|M15|C|32|Sunrise|USA
6|1|500|H|32|Doha|QAT
6|1|500|C|32|Rio de Janeiro|BRA
6|1|250|H|28|Delray Beach|USA
6|1|CH125|I|32|Lille|FRA
6|1|CH75|H|32|Metepec|MEX
6|1|CH75|H|32|Nova Délhi|IND
6|1|CH50|C|32|Tigre 1|ARG
6|1|M25|H|32|Vila Real de Santo António 2|POR
6|1|M25|I|32|Trento|ITA
6|1|M25|I|32|San José|CRC
6|1|M15|H|32|Villena 1|ESP
6|1|M15|I|32|Lannion|FRA
6|1|M15|I|32|The Hague|NED
6|1|M15|C|32|Antalya 3|TUR
6|1|M15|H|32|Sharm El Sheikh 4|EGY
6|1|M15|H|32|Monastir 5|TUN
6|1|M15|C|32|Nápoles 2|USA
7|1|500|H|32|Acapulco|MEX
7|1|500|H|32|Dubai|UAE
7|1|250|C|28|Santiago|CHI
7|1|CH100|I|32|Saint-Brieuc|FRA
7|1|CH75|I|32|Lugano|SUI
7|1|CH75|H|32|Pune|IND
7|1|CH50|C|32|Tigre 2|ARG
7|1|M25|H|32|Burnie|AUS
7|1|M25|H|32|Vale do Lobo 1|POR
7|1|M25|I|32|Pszczyna|POL
7|1|M15|H|32|Villena 2|ESP
7|1|M15|C|32|Antalya 4|TUR
7|1|M15|H|32|Sharm El Sheikh 5|EGY
7|1|M15|H|32|Monastir 6|TUN
7|1|M15|C|32|Nápoles 3|USA
7|1|M15|H|32|San José|CRC
8|2|1000|H|96|Indian Wells|USA
8|1|CH100|I|32|Thionville|FRA
8|1|CH75|C|32|Brasília|BRA
8|1|CH75|C|32|Kigali|RWA
8|1|CH50|H|32|Hersonissos 1|GRE
8|1|M25|H|32|Launceston|AUS
8|1|M25|H|32|Faro|POR
8|1|M25|I|32|Trimbach|SUI
8|1|M25|C|32|Yerba Buena|ARG
8|1|M15|I|32|Maanshan 1|CHN
8|1|M15|H|32|Torelló|ESP
8|1|M15|I|32|Poitiers|FRA
8|1|M15|H|32|Heraclião 1|GRE
8|1|M15|H|32|Sharm El Sheikh 6|EGY
8|1|M15|H|32|Monastir 7|TUN
8|1|M15|I|32|Sherbrooke|CAN
9|1|CH175|H|32|Phoenix|USA
9|1|CH175|H|32|Punta Cana|DOM
9|1|CH100|C|32|Kigali|RWA
9|1|CH75|I|32|Cherbourg-en-Cotentin|FRA
9|1|CH75|C|32|Santiago|CHI
9|1|CH50|H|32|Hersonissos 2|GRE
9|1|M25|H|32|Timaru|NZL
9|1|M25|H|32|Kolkata|IND
9|1|M25|I|32|Créteil|FRA
9|1|M15|I|32|Maanshan 2|CHN
9|1|M15|H|32|Hinode|JPN
9|1|M15|C|32|Poreč|CRO
9|1|M15|H|32|Heraclião 2|GRE
9|1|M15|H|32|Sharm El Sheikh 7|EGY
9|1|M15|H|32|Monastir 8|TUN
9|1|M15|I|32|Montreal|CAN
9|1|M15|C|32|La Plata|ARG
10|2|1000|H|96|Miami|USA
10|1|CH75|C|32|Asunción|PAR
10|1|CH75|H|32|Cuernavaca|MEX
10|1|CH75|C|32|Murcia|ESP
10|1|CH75|C|32|Zadar|CRO
10|1|M25|H|32|Mumbai 1|IND
10|1|M25|C|32|Badalona|ESP
10|1|M25|I|32|Toulouse–Balma|FRA
10|1|M25|H|32|Heraclião 1|GRE
10|1|M25|H|32|Bakersfield|USA
10|1|M15|G|32|Wodonga|AUS
10|1|M15|H|32|Nishitokyo|JPN
10|1|M15|I|32|Maanshan 3|CHN
10|1|M15|C|32|Foggia|ITA
10|1|M15|C|32|Rovinj|CRO
10|1|M15|H|32|Sharm El Sheikh 8|EGY
10|1|M15|H|32|Monastir 9|TUN
10|1|M15|C|32|Punta del Este 1|URU
11|1|CH125|H|32|Morelia|MEX
11|1|CH125|C|32|Nápoles|ITA
11|1|CH100|C|32|Alicante|ESP
11|1|CH100|C|32|São Paulo|BRA
11|1|CH50|C|32|Bucaramanga|COL
11|1|CH50|C|32|Split|CRO
11|1|CH50|H|32|Yokkaichi|JPN
11|1|M25|C|32|Tarragona|ESP
11|1|M25|I|32|Saint-Dizier|FRA
11|1|M25|H|32|Las Vegas 1|USA
11|1|M15|G|32|Swan Hill|AUS
11|1|M15|H|32|Tsukuba|JPN
11|1|M15|I|32|Maanshan 4|CHN
11|1|M15|H|32|Ahmedabad|IND
11|1|M15|I|32|Altamura|ITA
11|1|M15|C|32|Opatija|CRO
11|1|M15|H|32|Heraclião 3|GRE
11|1|M15|H|32|Sharm El Sheikh 9|EGY
11|1|M15|H|32|Monastir 10|TUN
11|1|M15|C|32|Punta del Este 2|URU
12|1|250|C|28|Bucareste|ROU
12|1|250|C|28|Houston|USA
12|1|250|C|28|Marrakech|MAR
12|1|CH100|C|32|Menorca|ESP
12|1|CH75|C|32|Barletta|ITA
12|1|CH75|C|32|San Luis Potosí|MEX
12|1|CH75|C|32|São Leopoldo|BRA
12|1|CH50|H|32|Miyazaki|JPN
12|1|M25|I|32|Maanshan 1|CHN
12|1|M25|C|32|Reus|ESP
12|1|M25|C|32|Santa Margherita di Pula 1|ITA
12|1|M25|H|32|Heraclião 2|GRE
12|1|M15|H|32|Kashiwa|JPN
12|1|M15|H|32|Sharm El Sheikh 10|EGY
12|1|M15|H|32|Monastir 11|TUN
13|1|1000|C|56|Monte Carlo|FRA
13|1|CH125|C|32|Cidade do México|MEX
13|1|CH125|C|32|Monza|ITA
13|1|CH75|C|32|Campinas|BRA
13|1|CH75|C|32|Madri|ESP
13|1|CH75|C|32|Sarasota|USA
13|1|CH50|H|32|Wuning 1|CHN
13|1|M25|I|32|Maanshan 2|CHN
13|1|M25|C|32|Santa Margherita di Pula 2|ITA
13|1|M25|H|32|Sharm El Sheikh 1|EGY
13|1|M25|H|32|Monastir 5|TUN
13|1|M15|H|32|Heraclião 4|GRE
13|1|M15|H|32|Monastir 12|TUN
13|1|M15|C|32|Boca Raton|USA
14|1|500|C|32|Barcelona|ESP
14|1|500|C|32|Munique|GER
14|1|CH125|H|32|Busan|KOR
14|1|CH125|C|32|Oeiras|POR
14|1|CH75|C|32|Santa Cruz de la Sierra 1|BOL
14|1|CH75|C|32|Tallahassee|USA
14|1|CH50|H|32|Wuning 2|CHN
14|1|M25|C|32|Anning|CHN
14|1|M25|C|32|Santa Margherita di Pula 3|ITA
14|1|M25|H|32|Sharm El Sheikh 2|EGY
14|1|M25|H|32|Monastir 6|TUN
14|1|M15|I|32|Singapura 1|SGP
14|1|M15|H|32|Ceuta|ESP
14|1|M15|C|32|Dubrovnik|CRO
14|1|M15|H|32|Heraclião 5|GRE
14|1|M15|H|32|Pretoria 1|RSA
14|1|M15|H|32|Monastir 13|TUN
14|1|M15|C|32|Orlando 1|USA
15|2|1000|C|96|Madri|ESP
15|1|CH75|H|32|Gwangju|KOR
15|1|CH75|C|32|Roma|ITA
15|1|CH75|C|32|Savannah|USA
15|1|CH50|H|32|Abidjan|CIV
15|1|CH50|C|32|Shymkent 1|KAZ
15|1|M25|H|32|Luzhou|CHN
15|1|M25|C|32|Angers|FRA
15|1|M25|C|32|Santa Margherita di Pula 4|ITA
15|1|M25|H|32|Sharm El Sheikh 3|EGY
15|1|M25|H|32|Xalapa|MEX
15|1|M15|I|32|Singapura 2|SGP
15|1|M15|H|32|Sanxenxo|ESP
15|1|M15|H|32|Heraclião 6|GRE
15|1|M15|H|32|Pretoria 2|RSA
15|1|M15|H|32|Monastir 14|TUN
15|1|M15|C|32|Orlando 2|USA
15|1|M15|C|32|Quito 1|ECU
16|1|CH175|C|32|Aix-en-Provence|FRA
16|1|CH175|C|32|Cagliari|ITA
16|1|CH100|C|32|Mauthausen|AUT
16|1|CH75|H|32|Jiujiang|CHN
16|1|CH75|C|32|Ostrava|CZE
16|1|CH75|H|32|Abidjan|CIV
16|1|CH50|C|32|Shymkent 2|KAZ
16|1|M25|H|32|Nakhon Pathom 1|THA
16|1|M25|H|32|Nottingham 1|GBR
16|1|M25|H|32|Quinta do Lago|POR
16|1|M25|C|32|Castelldefels|ESP
16|1|M25|C|32|Santa Margherita di Pula 5|ITA
16|1|M25|C|32|Luján|ARG
16|1|M15|H|32|Islamabad 1|PAK
16|1|M15|C|32|Oegstgeest|NED
16|1|M15|H|32|Mbombela 1|RSA
16|1|M15|H|32|Hurghada 3|EGY
16|1|M15|H|32|Monastir 15|TUN
16|1|M15|C|32|Orange Park|USA
16|1|M15|I|32|Villahermosa|MEX
16|1|M15|C|32|Quito 2|ECU
17|2|1000|C|96|Roma|ITA
17|1|CH100|H|32|Wuxi|CHN
17|1|CH75|C|32|Francavilla al Mare|ITA
17|1|CH50|C|32|Brazzaville|CGO
17|1|CH50|C|32|Santos|BRA
17|1|M25|H|32|Nakhon Pathom 2|THA
17|1|M25|H|32|Nottingham 2|GBR
17|1|M25|H|32|Loulé|POR
17|1|M25|C|32|Sabadell 1|ESP
17|1|M25|C|32|Santa Margherita di Pula 6|ITA
17|1|M25|C|32|Villa María|ARG
17|1|M15|H|32|Wuning 1|CHN
17|1|M15|H|32|Islamabad 2|PAK
17|1|M15|H|32|Mbombela 2|RSA
17|1|M15|H|32|Hurghada 4|EGY
17|1|M15|H|32|Monastir 16|TUN
17|1|M15|C|32|Vero Beach|USA
18|1|CH175|C|32|Bordeaux|FRA
18|1|CH175|C|32|Valencia|ESP
18|1|CH100|C|32|Oeiras 2|POR
18|1|CH75|C|32|Túnis|TUN
18|1|CH75|C|32|Zagreb|CRO
18|1|CH50|H|32|Bengaluru 1|IND
18|1|CH50|C|32|Córdoba|ARG
18|1|M25|H|32|Kutaisi 1|GEO
18|1|M25|C|32|Vic|ESP
18|1|M25|C|32|Reggio Emilia|ITA
18|1|M25|C|32|Louny|CZE
18|1|M25|H|32|Hurghada|EGY
18|1|M25|C|32|Pensacola|USA
18|1|M15|H|32|Andong|KOR
18|1|M15|H|32|Wuning 2|CHN
18|1|M15|H|32|Nakhon Pathom|THA
18|1|M15|C|32|Kuršumlijska Banja 1|SRB
18|1|M15|C|32|Prijedor|BIH
18|1|M15|H|32|Gaborone 1|BOT
18|1|M15|H|32|Monastir 17|TUN
18|1|M15|C|32|Maringá 1|BRA
19|1|500|C|32|Hamburgo|GER
19|1|250|C|28|Genebra|SUI
19|1|CH75|C|32|Istanbul 1|TUR
19|1|CH50|H|32|Bengaluru 2|IND
19|1|CH50|C|32|Cervia|ITA
19|1|M25|H|32|Kutaisi 2|GEO
19|1|M25|C|32|Mataró|ESP
19|1|M25|C|32|Deauville|FRA
19|1|M25|C|32|Bol 1|CRO
19|1|M15|H|32|Gimcheon 1|KOR
19|1|M15|H|32|Lu'an 1|CHN
19|1|M15|C|32|Klagenfurt|AUT
19|1|M15|C|32|Litija|SLO
19|1|M15|C|32|Bucareste 1|ROU
19|1|M15|C|32|Kuršumlijska Banja 2|SRB
19|1|M15|C|32|Doboj|BIH
19|1|M15|H|32|Kayseri 1|TUR
19|1|M15|H|32|Gaborone 2|BOT
19|1|M15|H|32|Hurghada 5|EGY
19|1|M15|H|32|Monastir 18|TUN
19|1|M15|C|32|Maringá 2|BRA
20|2|GS|C|128|Paris|FRA
20|1|CH100|C|32|Chișinău|MDA
20|1|CH75|H|32|Little Rock|USA
20|1|CH75|C|32|Vicenza|ITA
20|1|CH50|H|32|Centurion 1|RSA
20|1|CH50|C|32|Košice|SVK
20|1|M25|C|32|Carnac|FRA
20|1|M25|C|32|Troisdorf|GER
20|1|M25|C|32|Grado|ITA
20|1|M25|C|32|Bol 2|CRO
20|1|M25|C|32|Kuršumlijska Banja 1|SRB
20|1|M15|C|32|Karuizawa|JPN
20|1|M15|H|32|Gimcheon 2|KOR
20|1|M15|H|32|Lu'an 2|CHN
20|1|M15|C|32|Tsaghkadzor 1|ARM
20|1|M15|H|32|Kutaisi|GEO
20|1|M15|C|32|Kranjska Gora|SLO
20|1|M15|C|32|Brčko|BIH
20|1|M15|H|32|Kayseri 2|TUR
20|1|M15|H|32|Monastir 19|TUN
20|1|M15|H|32|Lakewood 1|USA
21|1|CH125|G|32|Birmingham|GBR
21|1|CH125|C|32|Perugia|ITA
21|1|CH100|C|32|Bad Rappenau|GER
21|1|CH100|C|32|Prostějov|CZE
21|1|CH75|H|32|Tyler|USA
21|1|CH50|H|32|Centurion 2|RSA
21|1|M25|C|32|Caltanissetta|ITA
21|1|M25|C|32|Bistrița|ROU
21|1|M25|C|32|Cuiabá|BRA
21|1|M15|H|32|Lu'an 3|CHN
21|1|M15|C|32|Tsaghkadzor 2|ARM
21|1|M15|C|32|Rosbach|GER
21|1|M15|C|32|Ljubljana|SLO
21|1|M15|C|32|Szentendre|HUN
21|1|M15|C|32|Kuršumlijska Banja 3|SRB
21|1|M15|H|32|Kayseri 3|TUR
21|1|M15|H|32|Monastir 20|TUN
21|1|M15|H|32|Lakewood 2|USA
21|1|M15|H|32|Harmon|GUM
22|1|250|G|28|'s-Hertogenbosch|NED
22|1|250|G|28|Stuttgart|GER
22|1|CH125|G|32|Ilkley|GBR
22|1|CH100|C|32|Bratislava 1|SVK
22|1|CH100|C|32|Lyon|FRA
22|1|CH75|C|32|Cattolica|ITA
22|1|CH50|C|32|San Miguel de Tucumán|ARG
22|1|M25|H|32|Martos|ESP
22|1|M25|C|32|Värnamo|SWE
22|1|M25|C|32|Česká Lípa|CZE
22|1|M25|C|32|Kiseljak|BIH
22|1|M25|H|32|Wichita|USA
22|1|M15|H|32|Tóquio 1|JPN
22|1|M15|I|32|Ma'anshan 1|CHN
22|1|M15|C|32|Messina|ITA
22|1|M15|H|32|Vaasa|FIN
22|1|M15|C|32|Nyíregyháza|HUN
22|1|M15|C|32|Curtea de Argeș 1|ROU
22|1|M15|C|32|Kuršumlijska Banja 4|SRB
22|1|M15|H|32|Kayseri 4|TUR
22|1|M15|H|32|Monastir 21|TUN
22|1|M15|H|32|Los Angeles|USA
22|1|M15|H|32|Brasília|BRA
23|1|500|G|32|Halle|GER
23|1|500|G|32|Londres|GBR
23|1|CH125|G|32|Nottingham|GBR
23|1|CH125|C|32|Parma|ITA
23|1|CH100|C|32|Poznań|POL
23|1|CH75|G|32|Dublin|IRL
23|1|CH50|C|32|Asunción|PAR
23|1|CH50|C|32|Royan|FRA
23|1|M25|H|32|Lourinhã|POR
23|1|M25|C|32|Milão|ITA
23|1|M25|C|32|Klosters|SUI
23|1|M25|C|32|Samobor|CRO
23|1|M25|H|32|Tulsa|USA
23|1|M15|H|32|Tóquio 2|JPN
23|1|M15|I|32|Ma'anshan 2|CHN
23|1|M15|C|32|Mungia-Laukariz|ESP
23|1|M15|C|32|Bourg-en-Bresse|FRA
23|1|M15|C|32|Saarlouis|GER
23|1|M15|C|32|Gyula|HUN
23|1|M15|C|32|Constanța|ROU
23|1|M15|C|32|Kuršumlijska Banja 5|SRB
23|1|M15|H|32|Kayseri 5|TUR
23|1|M15|H|32|Monastir 22|TUN
23|1|M15|H|32|Irvine|USA
24|1|250|G|28|Maiorca|ESP
24|1|250|G|28|Eastbourne|GBR
24|1|CH75|C|32|Târgu Mureș|ROU
24|1|CH50|C|32|Piracicaba|BRA
24|1|CH50|C|32|Plovdiv 1|BUL
24|1|M25|H|32|Porto|POR
24|1|M25|H|32|Bakio|ESP
24|1|M25|C|32|Bruxelas|BEL
24|1|M25|C|32|Zagreb|CRO
24|1|M25|C|32|Tangier|MAR
24|1|M15|H|32|Wuning 3|CHN
24|1|M15|C|32|Alkmaar|NED
24|1|M15|C|32|Kamen|GER
24|1|M15|C|32|Bergamo|ITA
24|1|M15|C|32|Slovenska Bistrica|SLO
24|1|M15|C|32|Rzeszów|POL
24|1|M15|C|32|Kuršumlijska Banja 6|SRB
24|1|M15|H|32|Kayseri 6|TUR
24|1|M15|H|32|Monastir 23|TUN
24|1|M15|H|32|Claremont|USA
25|2|GS|G|128|Londres|GBR
25|1|CH75|C|32|Brașov|ROU
25|1|CH75|H|32|Cary|USA
25|1|CH75|C|32|Milão|ITA
25|1|CH50|C|32|Quito|ECU
25|1|CH50|C|32|Troyes|FRA
25|1|M25|H|32|Figueira da Foz|POR
25|1|M25|H|32|Ajaccio|FRA
25|1|M25|C|32|Nivelles|BEL
25|1|M25|C|32|Marburg|GER
25|1|M25|C|32|Skopje|MKD
25|1|M25|C|32|Rabat 1|MAR
25|1|M15|H|32|Tóquio 3|JPN
25|1|M15|H|32|Wuning 4|CHN
25|1|M15|C|32|Getxo|ESP
25|1|M15|C|32|Amstelveen|NED
25|1|M15|C|32|Štore|SLO
25|1|M15|C|32|Umag|CRO
25|1|M15|C|32|Kuršumlijska Banja 7|SRB
25|1|M15|H|32|Kayseri 7|TUR
25|1|M15|H|32|Hillcrest 1|RSA
25|1|M15|H|32|Monastir 24|TUN
25|1|M15|H|32|San Diego 1|USA
26|1|CH125|C|32|Braunschweig|GER
26|1|CH125|G|32|Newport|USA
26|1|CH100|C|32|Iași|ROU
26|1|CH75|C|32|Bogotá 1|COL
26|1|CH75|C|32|Trieste|ITA
26|1|CH50|C|32|Liège|BEL
26|1|CH50|G|32|Nottingham 2|GBR
26|1|M25|H|32|Roda de Berà|ESP
26|1|M25|C|32|Bastia-Lucciana|FRA
26|1|M25|C|32|The Hague|NED
26|1|M25|C|32|Kassel|GER
26|1|M25|H|32|Laval|CAN
26|1|M25|I|32|Dallas|USA
26|1|M15|H|32|Tóquio 4|JPN
26|1|M15|H|32|Wuning 5|CHN
26|1|M15|C|32|Łódź|POL
26|1|M15|C|32|Bucareste 2|ROU
26|1|M15|C|32|Kuršumlijska Banja 8|SRB
26|1|M15|H|32|Hillcrest 2|RSA
26|1|M15|H|32|Monastir 25|TUN
26|1|M15|H|32|Rancho Santa Fe|USA
26|1|M15|C|32|San Salvador de Jujuy|ARG
27|1|250|C|28|Båstad|SWE
27|1|250|C|28|Gstaad|SUI
27|1|250|C|28|Umag|CRO
27|1|CH75|C|32|Bunschoten|NED
27|1|CH75|C|32|Cordenons|ITA
27|1|CH75|H|32|Granby|CAN
27|1|CH75|H|32|Lincoln|USA
27|1|CH75|H|32|Pozoblanco|ESP
27|1|M25|H|32|Brisbane|AUS
27|1|M25|C|32|Gandía|ESP
27|1|M25|C|32|Uriage|FRA
27|1|M25|C|32|Kramsach|AUT
27|1|M25|H|32|Hillcrest|RSA
27|1|M25|H|32|Louisville|USA
27|1|M15|H|32|Wuning 6|CHN
27|1|M15|H|32|Castelo Branco|POR
27|1|M15|C|32|Uslar|GER
27|1|M15|C|32|Gubbio|ITA
27|1|M15|C|32|Nova Gorica|SLO
27|1|M15|C|32|Slobozia|ROU
27|1|M15|C|32|Kuršumlijska Banja 9|SRB
27|1|M15|H|32|Monastir 26|TUN
27|1|M15|C|32|Rochester|USA
27|1|M15|C|32|Villa Constitución|ARG
28|1|250|C|28|Kitzbühel|AUT
28|1|250|C|28|Estoril|POR
28|1|CH125|C|32|Zug|SUI
28|1|CH125|H|32|Bloomfield Hills|USA
28|1|CH75|H|32|Segovia|ESP
28|1|CH75|C|32|Tampere|FIN
28|1|CH75|H|32|Winnipeg|CAN
28|1|M25|C|32|Dénia|ESP
28|1|M25|C|32|Metzingen|GER
28|1|M25|C|32|Ollersbach|AUT
28|1|M25|C|32|Bacău|ROU
28|1|M25|H|32|Champaign|USA
28|1|M25|C|32|São Paulo|BRA
28|1|M15|H|32|Brisbane 1|AUS
28|1|M15|H|32|Bali 1|INA
28|1|M15|H|32|Rognac|FRA
28|1|M15|C|32|Segrate|ITA
28|1|M15|C|32|Kuršumlijska Banja 10|SRB
28|1|M15|H|32|Huamantla 3|MEX
29|1|500|H|32|Washington|USA
29|1|250|H|28|Los Cabos|MEX
29|1|CH125|C|32|San Marino|SMR
29|1|CH125|H|32|Vancouver|CAN
29|1|CH75|C|32|Bonn|GER
29|1|CH75|C|32|Liberec|CZE
29|1|CH50|H|32|Samsun|TUR
29|1|M25|H|32|Aldershot|GBR
29|1|M25|C|32|Wetzlar|GER
29|1|M25|C|32|Bolzano|ITA
29|1|M25|C|32|Gentofte|DEN
29|1|M25|C|32|Koszalin|POL
29|1|M25|C|32|Pitești|ROU
29|1|M25|H|32|Edwardsville|USA
29|1|M15|H|32|Brisbane 2|AUS
29|1|M15|H|32|Bali 2|INA
29|1|M15|H|32|Astana 1|KAZ
29|1|M15|I|32|Dublin|IRL
29|1|M15|C|32|Xàtiva|ESP
29|1|M15|C|32|Strasbourg|FRA
29|1|M15|C|32|Wels|AUT
29|1|M15|C|32|Kuršumlijska Banja 11|SRB
29|1|M15|H|32|Huamantla 4|MEX
29|1|M15|C|32|São Paulo|BRA
30|1|1000|H|96|Toronto|CAN
30|1|CH100|C|32|Hagen|GER
30|1|CH75|H|32|Grodzisk Mazowiecki|POL
30|1|CH75|H|32|Lexington|USA
30|1|CH50|H|32|Istanbul|TUR
30|1|CH50|C|32|Plovdiv 2|BUL
30|1|M25|H|32|Roehampton|GBR
30|1|M25|H|32|Tauste|ESP
30|1|M25|C|32|Fano|ITA
30|1|M25|C|32|Kuršumlijska Banja 2|SRB
30|1|M25|H|32|Southaven|USA
30|1|M25|C|32|Londrina|BRA
30|1|M15|H|32|Tianjin 1|CHN
30|1|M15|H|32|Astana 2|KAZ
30|1|M15|C|32|Eupen|BEL
30|1|M15|C|32|Frankfurt|GER
30|1|M15|C|32|Bielsko-Biała|POL
30|1|M15|C|32|Poprad|SVK
30|1|M15|C|32|Curtea de Argeș 2|ROU
31|2|1000|H|96|Cincinnati|USA
31|1|CH75|H|32|Brownsburg|USA
31|1|CH75|C|32|Hamburgo|GER
31|1|CH75|C|32|Todi|ITA
31|1|CH50|H|32|Astana|KAZ
31|1|M25|H|32|Idanha-a-Nova 1|POR
31|1|M25|C|32|Koksijde|BEL
31|1|M25|C|32|Muttenz|SUI
31|1|M25|C|32|Kuršumlijska Banja 3|SRB
31|1|M25|H|32|East Lansing|USA
31|1|M15|H|32|Tianjin 2|CHN
31|1|M15|C|32|Trier|GER
31|1|M15|H|32|Varsóvia|POL
31|1|M15|C|32|Malmö|SWE
31|1|M15|H|32|Turku|FIN
31|1|M15|C|32|Târgu Jiu|ROU
31|1|M15|C|32|Asunción 1|PAR
32|1|CH125|H|32|Cancún|MEX
32|1|CH125|H|32|Quebec City|CAN
32|1|CH75|H|32|Kingston 1|JAM
32|1|CH75|C|32|Praga|CZE
32|1|CH50|H|32|Roehampton 1|GBR
32|1|CH50|C|32|Sion|SUI
32|1|M25|H|32|Taipei 1|TPE
32|1|M25|H|32|Idanha-a-Nova 2|POR
32|1|M25|C|32|Santander|ESP
32|1|M25|C|32|Überlingen|GER
32|1|M25|C|32|Lesa|ITA
32|1|M25|C|32|Slovenj Gradec|SLO
32|1|M15|I|32|Ma'anshan 3|CHN
32|1|M15|C|32|Lambermont|BEL
32|1|M15|C|32|Mistelbach|AUT
32|1|M15|C|32|Båstad|SWE
32|1|M15|C|32|Kraków|POL
32|1|M15|C|32|Arad|ROU
32|1|M15|C|32|Kuršumlijska Banja 12|SRB
32|1|M15|C|32|Asunción 2|PAR
33|1|250|H|48|Winston-Salem|USA
33|1|CH75|H|32|Kingston 2|JAM
33|1|CH50|C|32|Augsburg|GER
33|1|CH50|H|32|Roehampton 2|GBR
33|1|M25|H|32|Taipei 2|TPE
33|1|M25|C|32|Oviedo|ESP
33|1|M25|C|32|Oldenzaal|NED
33|1|M25|C|32|Lausanne|SUI
33|1|M25|C|32|Poznań|POL
33|1|M25|C|32|Maribor|SLO
33|1|M15|I|32|Ma'anshan 4|CHN
33|1|M15|C|32|Cap d'Agde|FRA
33|1|M15|C|32|Allershausen|GER
33|1|M15|C|32|Viena|AUT
33|1|M15|C|32|Pécs|HUN
33|1|M15|C|32|Bucareste 3|ROU
33|1|M15|C|32|Kuršumlijska Banja 13|SRB
33|1|M15|H|32|Hurghada 6|EGY
33|1|M15|H|32|Monastir 27|TUN
33|1|M15|H|32|Champaign|USA
33|1|M15|C|32|Mar del Plata|ARG
34|2|GS|H|128|Nova York|USA
34|1|CH75|C|32|Como|ITA
34|1|CH75|H|32|Manacor|ESP
34|1|CH75|C|32|Porto|POR
34|1|CH75|H|32|Zhangjiagang|CHN
34|1|CH50|C|32|Plovdiv 3|BUL
34|1|M25|H|32|Urayasu|JPN
34|1|M25|H|32|Bagnères-de-Bigorre|FRA
34|1|M25|C|32|Meerbusch|GER
34|1|M25|C|32|Casablanca|MAR
34|1|M15|H|32|Bali 3|INA
34|1|M15|H|32|Nonthaburi 1|THA
34|1|M15|H|32|Wuning 7|CHN
34|1|M15|C|32|Madri 1|ESP
34|1|M15|C|32|Haren|NED
34|1|M15|C|32|Bologna|ITA
34|1|M15|C|32|Szczawno-Zdrój|POL
34|1|M15|C|32|Buzău|ROU
34|1|M15|C|32|Kuršumlijska Banja 14|SRB
34|1|M15|H|32|Hurghada 7|EGY
34|1|M15|H|32|Monastir 28|TUN
34|1|M15|H|32|Porto Velho|BRA
34|1|M15|I|32|Trelew|ARG
35|1|CH125|C|32|Gênova|ITA
35|1|CH125|C|32|Sevilha|ESP
35|1|CH100|H|32|Xangai|CHN
35|1|CH100|C|32|Tulln|AUT
35|1|CH75|H|32|Cassis|FRA
35|1|CH75|H|32|Istanbul 2|TUR
35|1|CH50|H|32|Phan Thiết 3|VIE
35|1|M25|H|32|Sapporo|JPN
35|1|M25|H|32|Sintra 1|POR
35|1|M25|C|32|Gijón|ESP
35|1|M25|I|32|Plaisir|FRA
35|1|M25|H|32|Pozzuoli|ITA
35|1|M25|C|32|Rabat 2|MAR
35|1|M15|H|32|Bali 4|INA
35|1|M15|H|32|Nonthaburi 2|THA
35|1|M15|H|32|Wuning 8|CHN
35|1|M15|C|32|Tsaghkadzor 3|ARM
35|1|M15|C|32|Budapest|HUN
35|1|M15|H|32|Hurghada 8|EGY
35|1|M15|H|32|Monastir 29|TUN
35|1|M15|C|32|Leme|BRA
36|1|CH125|C|32|Szczecin|POL
36|1|CH125|H|32|Tiburon|USA
36|1|CH100|H|32|Guangzhou|CHN
36|1|CH100|I|32|Rennes|FRA
36|1|CH50|C|32|Biella|ITA
36|1|CH50|H|32|Phan Thiết 4|VIE
36|1|M25|H|32|Guiyang|CHN
36|1|M25|H|32|Sintra 2|POR
36|1|M25|I|32|Nevers|FRA
36|1|M25|C|32|Santa Margherita di Pula 7|ITA
36|1|M25|C|32|Zlatibor|SRB
36|1|M15|C|32|Tsaghkadzor 4|ARM
36|1|M15|C|32|Melilla|ESP
36|1|M15|H|32|Hurghada 9|EGY
36|1|M15|H|32|Monastir 30|TUN
36|1|M15|H|32|Belém|BRA
37|1|250|H|28|Chengdu|CHN
37|1|250|H|28|Hangzhou|CHN
37|1|CH125|H|32|Saint-Tropez|FRA
37|1|CH75|C|32|Buenos Aires|ARG
37|1|CH75|C|32|Gênova|ITA
37|1|CH75|C|32|Plovdiv|BUL
37|1|CH75|H|32|San Diego|USA
37|1|M25|H|32|Yinchuan|CHN
37|1|M25|H|32|Setúbal|POR
37|1|M25|C|32|Sabadell 2|ESP
37|1|M25|C|32|Santa Margherita di Pula 8|ITA
37|1|M25|C|32|Pardubice|CZE
37|1|M25|I|32|Falun|SWE
37|1|M25|H|32|Sharm El Sheikh 4|EGY
37|1|M15|H|32|Baku 1|AZE
37|1|M15|C|32|Telavi 1|GEO
37|1|M15|I|32|Forbach|FRA
37|1|M15|H|32|Monastir 31|TUN
37|1|M15|H|32|Columbia|USA
37|1|M15|C|32|Curitiba|BRA
38|1|500|H|32|Tóquio|JPN
38|1|500|H|32|Pequim|CHN
38|1|CH125|H|32|Porto|POR
38|1|CH100|H|32|Jingshan|CHN
38|1|CH75|I|32|Columbus|USA
38|1|CH75|C|32|Curitiba|BRA
38|1|CH75|I|32|Mouilleron-le-Captif|FRA
38|1|CH50|C|32|Bari|ITA
38|1|M25|H|32|Darwin 1|AUS
38|1|M25|C|32|Zaragoza|ESP
38|1|M25|C|32|Slobozia|ROU
38|1|M25|C|32|Kigali 1|RWA
38|1|M15|H|32|Lu'an 4|CHN
38|1|M15|H|32|Baku 2|AZE
38|1|M15|C|32|Telavi 2|GEO
38|1|M15|C|32|Šibenik|CRO
38|1|M15|H|32|Sharm El Sheikh 11|EGY
38|1|M15|H|32|Monastir 32|TUN
38|1|M15|H|32|Ann Arbor|USA
38|1|M15|H|32|Fayetteville|USA
39|2|1000|H|96|Xangai|CHN
39|1|CH100|H|32|Villena|ESP
39|1|CH75|C|32|Antofagasta|CHI
39|1|CH75|C|32|Braga|POR
39|1|CH50|C|32|Palermo|ITA
39|1|CH50|H|32|Wuning 3|CHN
39|1|M25|H|32|Darwin 2|AUS
39|1|M25|H|32|Lu'an|CHN
39|1|M25|C|32|Santa Margherita di Pula 9|ITA
39|1|M25|C|32|Kigali 2|RWA
39|1|M15|H|32|Pontevedra|ESP
39|1|M15|I|32|Rodez|FRA
39|1|M15|C|32|Burgas|BUL
39|1|M15|H|32|Heraclião 7|GRE
39|1|M15|H|32|Sharm El Sheikh 12|EGY
39|1|M15|H|32|Monastir 33|TUN
39|1|M15|C|32|Quito 3|ECU
40|1|CH125|H|32|Jinan|CHN
40|1|CH125|H|32|Olbia|ITA
40|1|CH100|C|32|Maia|POR
40|1|CH100|I|32|Roanne|FRA
40|1|CH75|C|32|Santa Cruz de la Sierra 2|BOL
40|1|CH50|C|32|Catania|ITA
40|1|M25|H|32|Qiandaohu|CHN
40|1|M25|H|32|Solapur|IND
40|1|M25|C|32|Santa Margherita di Pula 10|ITA
40|1|M25|H|32|Luanda 1|ANG
40|1|M25|H|32|Austin|USA
40|1|M15|I|32|Offenbach am Main|GER
40|1|M15|I|32|Szabolcsveresmart|HUN
40|1|M15|C|32|Bol 1|CRO
40|1|M15|H|32|Heraclião 8|GRE
40|1|M15|H|32|Sharm El Sheikh 13|EGY
40|1|M15|H|32|Monastir 34|TUN
40|1|M15|H|32|Lexington|USA
40|1|M15|C|32|Maringá 3|BRA
40|1|M15|C|32|Quito 4|ECU
41|1|250|I|28|Almaty|KAZ
41|1|250|I|28|Estocolmo|SWE
41|1|250|I|28|Lyon|FRA
41|1|CH100|C|32|Lisboa|POR
41|1|CH75|C|32|Cali|COL
41|1|CH75|H|32|Fort Worth|USA
41|1|CH75|H|32|Nansha|CHN
41|1|CH50|C|32|Florença|ITA
41|1|M25|H|32|Tamworth 1|AUS
41|1|M25|H|32|Mumbai 2|IND
41|1|M25|I|32|Redbridge|GBR
41|1|M25|I|32|Sarreguemines|FRA
41|1|M25|C|32|Santa Margherita di Pula 11|ITA
41|1|M25|H|32|Luanda 2|ANG
41|1|M15|H|32|Tanagura|JPN
41|1|M15|H|32|Shenzhen|CHN
41|1|M15|I|32|Singapura 3|SGP
41|1|M15|C|32|Bol 2|CRO
41|1|M15|H|32|Heraclião 9|GRE
41|1|M15|H|32|Sharm El Sheikh 14|EGY
41|1|M15|H|32|Monastir 35|TUN
41|1|M15|I|32|Ithaca|USA
41|1|M15|C|32|Maceió|BRA
42|1|500|I|32|Basileia|SUI
42|1|500|I|32|Viena|AUT
42|1|CH125|H|32|Seoul|KOR
42|1|CH100|I|32|Brest|FRA
42|1|CH100|I|32|Sioux Falls|USA
42|1|CH75|C|32|Guayaquil|ECU
42|1|CH75|H|32|Ningbo|CHN
42|1|M25|H|32|Tamworth 2|AUS
42|1|M25|I|32|Sheffield 2|GBR
42|1|M25|H|32|Marsa|MLT
42|1|M25|H|32|Las Vegas 2|USA
42|1|M25|H|32|Norman|USA
42|1|M15|H|32|Yanagawa|JPN
42|1|M15|I|32|Singapura 4|SGP
42|1|M15|H|32|Fergana 1|UZB
42|1|M15|I|32|Sëlva Gardena|ITA
42|1|M15|H|32|Heraclião 10|GRE
42|1|M15|H|32|Sharm El Sheikh 15|EGY
42|1|M15|H|32|Monastir 36|TUN
42|1|M15|H|32|Pembroke 1|BER
42|1|M15|H|32|Mazatlán|MEX
42|1|M15|C|32|João Pessoa|BRA
43|1|1000|I|56|Paris|FRA
43|1|CH125|C|32|Sauipe|BRA
43|1|CH100|I|32|Bratislava 2|SVK
43|1|CH100|H|32|Taipei|TPE
43|1|CH75|I|32|Charlottesville|USA
43|1|CH50|H|32|Taranto|ITA
43|1|CH50|C|32|Villa María|ARG
43|1|M25|C|32|Valencia|ESP
43|1|M25|H|32|Heraclião 3|GRE
43|1|M25|H|32|Harlingen|USA
43|1|M25|C|32|Guadalajara|MEX
43|1|M15|I|32|Ma'anshan 5|CHN
43|1|M15|H|32|Fergana 2|UZB
43|1|M15|C|32|San Gregorio di Catania|ITA
43|1|M15|C|32|Antalya 5|TUR
43|1|M15|H|32|Sharm El Sheikh 16|EGY
43|1|M15|H|32|Monastir 37|TUN
43|1|M15|H|32|Pembroke 2|BER
43|1|M15|I|32|Trois-Rivières|CAN
43|1|M15|C|32|Hilton Head Island|USA
43|1|M15|H|32|Salvador|BRA
44|1|250|I|28|Bruxelas|BEL
44|1|CH125|I|32|Orléans|FRA
44|1|CH75|I|32|Knoxville|USA
44|1|CH75|H|32|Matsuyama|JPN
44|1|CH75|C|32|Lima|PER
44|1|CH75|H|32|Brisbane 3|AUS
44|1|CH50|H|32|Hersonissos 3|GRE
44|1|CH50|H|32|Monastir 1|TUN
44|1|M25|H|32|Vale do Lobo 2|POR
44|1|M25|C|32|San Gregorio di Catania|ITA
44|1|M25|I|32|Montreal|CAN
44|1|M25|I|32|Columbus|USA
44|1|M25|C|32|Santa Cruz do Sul|BRA
44|1|M15|I|32|Ma'anshan 6|CHN
44|1|M15|H|32|Hua Hin 1|THA
44|1|M15|H|32|Kuala Lumpur 1|MAS
44|1|M15|C|32|Las Palmas|ESP
44|1|M15|H|32|Heraclião 11|GRE
44|1|M15|C|32|Antalya 6|TUR
44|1|M15|H|32|Sharm El Sheikh 17|EGY
44|1|M15|H|32|Monastir 38|TUN
44|1|M15|C|32|Nápoles 4|USA
44|1|M15|C|32|Zamora|MEX
44|1|M15|C|32|Roldán|ARG
45|1|Finals|I|8|Turim|ITA
45|1|CH125|I|32|Helsinque|FIN
45|1|CH125|I|32|Metz|FRA
45|1|CH75|C|32|Montevideo|URU
45|1|CH75|I|32|Kobe|JPN
45|1|CH75|I|32|Drummondville|CAN
45|1|CH75|H|32|Sydney|AUS
45|1|CH50|I|32|Champaign|USA
45|1|M25|H|32|Bhubaneswar|IND
45|1|M25|H|32|Vale do Lobo 3|POR
45|1|M25|H|32|Heraclião 4|GRE
45|1|M25|H|32|Monastir 7|TUN
45|1|M25|H|32|Bradenton|USA
45|1|M25|C|32|Chihuahua|MEX
45|1|M25|C|32|Lajeado|BRA
45|1|M15|H|32|Hua Hin 2|THA
45|1|M15|H|32|Kuala Lumpur 2|MAS
45|1|M15|H|32|Alcalá de Henares|ESP
45|1|M15|C|32|Antalya 7|TUR
45|1|M15|H|32|Sharm El Sheikh 18|EGY
45|1|M15|H|32|Monastir 39|TUN
45|1|M15|C|32|Orlando 3|USA
45|1|M15|C|32|Santa Cruz 1|BOL
45|1|M15|C|32|Olavarria|ARG
46|1|CH75|C|32|Florianópolis|BRA
46|1|CH75|H|32|Playford|AUS
46|1|CH75|H|32|Yokohama|JPN
46|1|CH50|I|32|Ankara|TUR
46|1|CH50|H|32|Hersonissos 4|GRE
46|1|CH50|H|32|Monastir 2|TUN
46|1|CH50|H|32|San Salvador|ESA
46|1|M25|H|32|Bhopal|IND
46|1|M25|I|32|Hradec Králové|CZE
46|1|M15|H|32|Madri 2|ESP
46|1|M15|H|32|Heraclião 12|GRE
46|1|M15|C|32|Antalya 8|TUR
46|1|M15|H|32|Sharm El Sheikh 19|EGY
46|1|M15|H|32|Monastir 40|TUN
46|1|M15|C|32|Santa Cruz 2|BOL
47|1|CH75|C|32|Bogotá 2|COL
47|1|CH75|H|32|Temuco|CHI
47|1|CH50|I|32|Chișinău|MDA
47|1|CH50|H|32|Hersonissos 5|GRE
47|1|CH50|H|32|Soma Bay|EGY
47|1|CH50|I|32|Trnava 1|SVK
47|1|M25|H|32|Monastir 8|TUN
47|1|M25|C|32|Port St. Lucie|USA
47|1|M25|C|32|Punta Cana 1|DOM
47|1|M25|H|32|Barueri|BRA
47|1|M15|H|32|Gwalior|IND
47|1|M15|H|32|Islamabad 3|PAK
47|1|M15|C|32|Madri 3|ESP
47|1|M15|H|32|Heraclião 13|GRE
47|1|M15|C|32|Antalya 9|TUR
47|1|M15|H|32|Sharm El Sheikh 20|EGY
47|1|M15|H|32|Monastir 41|TUN
47|1|M15|H|32|San Diego 2|USA
47|1|M15|I|32|Tallahassee|USA
47|1|M15|C|32|Lima 1|PER
47|1|M15|C|32|Santa Cruz 3|BOL
48|1|CH50|I|32|Copenhague|DEN
48|1|CH50|C|32|La Paz 1|BOL
48|1|CH50|H|32|Monastir 3|TUN
48|1|CH50|H|32|Nonthaburi 2|THA
48|1|CH50|C|32|Rio de Janeiro|BRA
48|1|CH50|I|32|Trnava 2|SVK
48|1|M25|I|32|Singapura|SGP
48|1|M25|H|32|Islamabad|PAK
48|1|M25|C|32|Punta Cana 2|DOM
48|1|M15|H|32|Hamilton|NZL
48|1|M15|C|32|Antalya 10|TUR
48|1|M15|H|32|Sharm El Sheikh 21|EGY
48|1|M15|H|32|Monastir 42|TUN
48|1|M15|H|32|San Diego 3|USA
48|1|M15|C|32|Lima 2|PER
48|1|M15|C|32|Santiago 1|CHI
49|1|NextGen|I|8|Reggio Calabria|ITA
49|1|CH50|C|32|Blumenau|BRA
49|1|CH50|I|32|Guanzate|ITA
49|1|CH50|C|32|La Paz 2|BOL
49|1|CH50|H|32|Nonthaburi 3|THA
49|1|M25|H|32|Tauranga|NZL
49|1|M25|H|32|Monastir 9|TUN
49|1|M25|C|32|Punta Cana 3|DOM
49|1|M25|C|32|Lima|PER
49|1|M15|I|32|Singapura 5|SGP
49|1|M15|C|32|Antalya 11|TUR
49|1|M15|H|32|Monastir 43|TUN
49|1|M15|C|32|Santiago 2|CHI
50|1|M15|H|32|Bali 5|INA
50|1|M15|C|32|Antalya 12|TUR
50|1|M15|H|32|Monastir 44|TUN
51|1|M25|H|32|Bali|INA
51|1|M25|C|32|Marrakech|MAR
51|1|M15|H|32|Monastir 45|TUN`.split(`
`).map((e,t)=>{let[n,r,i,a,o,s,c]=e.split(`|`),l=0;for(let e of s)l=(l*31+e.charCodeAt(0))%997;return{id:t,w:+n,len:+r,cat:i,surf:a,draw:+o,city:s,nat:c,speed:(l%21-10)/100,mand:i===`GS`||i===`1000`&&s!==`Monte Carlo`}});globalThis.__EV=B;var ln=Array.from({length:52},(e,t)=>B.filter(e=>e.w===t)),un={GS:`Grand Slam`,1e3:`Masters 1000`,500:`ATP 500`,250:`ATP 250`,CH175:`Challenger 175`,CH125:`Challenger 125`,CH100:`Challenger 100`,CH75:`Challenger 75`,CH50:`Challenger 50`,M25:`M25`,M15:`M15`,Finals:`ATP Finals`,NextGen:`Next Gen Finals`},dn=[`GS`,`Finals`,`1000`,`500`,`250`,`NextGen`,`CH175`,`CH125`,`CH100`,`CH75`,`CH50`,`M25`,`M15`],er=e=>e===`GS`||e===`1000`||e===`500`||e===`250`||e===`Finals`||e===`NextGen`,tr=e=>e===`M15`||e===`M25`,nr={GS:{m:[2e3,1300,800,400,200,100,50,10],q:[30,16,8,0]},"1000-96":{m:[1e3,650,400,200,100,50,30,10],q:[20,10,0,0]},"1000-56":{m:[1e3,650,400,200,100,50,10],q:[30,16,0,0]},500:{m:[500,330,200,100,50,0],q:[25,13,0,0]},"250-48":{m:[250,165,100,50,25,13,0],q:[8,4,0,0]},250:{m:[250,165,100,50,25,0],q:[13,7,0,0]},CH175:{m:[175,90,50,25,13,0],q:[6,3,0,0]},CH125:{m:[125,64,35,16,8,0],q:[5,3,0,0]},CH100:{m:[100,50,25,14,7,0],q:[4,2,0,0]},CH75:{m:[75,44,22,12,6,0],q:[4,2,0,0]},CH50:{m:[50,25,14,8,4,0],q:[3,1,0,0]},M25:{m:[25,14,7,3,1,0],q:[0,0,0,0]},M15:{m:[15,8,4,2,1,0],q:[0,0,0,0]}},rr=e=>nr[`${e.cat}-${e.draw}`]??nr[e.cat]??{m:[],q:[0,0,0,0]},ir={win:200,sf:400,f:500},ar={GS:{m:[36e5,185e4,96e4,53e4,31e4,19e4,128e3,86e3],q:[48e3,32e3,22e3]},"1000-96":{m:[115e4,612e3,34e4,193e3,105e3,61e3,36e3,24e3],q:[14e3,7300]},"1000-56":{m:[108e4,59e4,322e3,176e3,94e3,5e4,28e3],q:[13800,7200]},500:{m:[48e4,258e3,137e3,7e4,37e3,2e4],q:[10500,5900]},"250-48":{m:[119e3,7e4,41e3,24e3,13900,8400,5100],q:[4200,2300]},250:{m:[112e3,65e3,38500,22300,12900,7900],q:[3800,2100]},CH175:{m:[42e3,24500,14500,8400,4900,3e3],q:[1500,950]},CH125:{m:[28500,16800,9900,5800,3400,2100],q:[1100,680]},CH100:{m:[22700,13300,7900,4600,2700,1650],q:[850,520]},CH75:{m:[15200,8900,5300,3100,1800,1100],q:[560,350]},CH50:{m:[9e3,5300,3150,1850,1080,660],q:[340,210]},M25:{m:[4320,2540,1505,875,515,312],q:[0,0]},M15:{m:[2160,1272,752,438,258,156],q:[0,0]}},or=e=>ar[`${e.cat}-${e.draw}`]??ar[e.cat]??{m:[],q:[]},sr={app:33e4,win:4e5,sf:115e4,f:23e5},cr={app:155e3,win:37e3,sf:12e4,f:16e4},V=e=>e.city.replace(/ \d+$/,``),lr=(e,t)=>((e,t)=>e>8&&e<12?`Quali, ${t-(e-8)}ª rodada`:sn[e])(t,ur(e).qr);function ur(e){return e.cat===`GS`?{wc:8,q:16,qsize:128,qr:3,seeds:32,slots:128}:e.cat===`1000`?e.draw===96?{wc:5,q:12,qsize:48,qr:2,seeds:32,slots:128}:{wc:4,q:7,qsize:28,qr:2,seeds:16,slots:64}:e.draw===48?{wc:4,q:4,qsize:16,qr:2,seeds:16,slots:64}:e.cat===`500`||e.cat===`250`?{wc:3,q:4,qsize:16,qr:2,seeds:8,slots:32}:tr(e.cat)?{wc:4,q:8,qsize:32,qr:2,seeds:8,slots:32}:{wc:3,q:6,qsize:24,qr:2,seeds:8,slots:32}}var H={};for(let e of`ALG|Argélia|Algeria|AF|arab|A90B10
ANG|Angola|Angola|AF||B95M5
ARG|Argentina|Argentina|SA|arg|M68L22N10
ARM|Armênia|Armenia|AS|arm|M80A20
AUS|Austrália|Australia|OC|anglo|N66M18E7S5B4
AUT|Áustria|Austria|EU|ger|N80M18B2
AZE|Azerbaijão|Azerbaijan|AS|kaz|M80A20
BEL|Bélgica|Belgium|EU|bel|N66M14B12A8
BER|Bermudas|Bermuda|NA||B60N40
BIH|Bósnia|Bosnia and Herzegovina|EU|balk|N55M45
BLR|Belarus|Belarus|EU|rus|N95M5
BOL|Bolívia|Bolivia|SA|lat|L80M20
BOT|Botsuana|Botswana|AF||B100
BRA|Brasil|Brazil|SA|bra|M44L30B16N9E1
BRN|Bahrein|Bahrain|AS||A100
BUL|Bulgária|Bulgaria|EU|bul|M60N40
CAN|Canadá|Canada|NA|can|N54M14B14E10S8
CGO|Congo|Republic of the Congo|AF||B100
CHI|Chile|Chile|SA|lat|M50L50
CHN|China|China|AS|chn|E100
CIV|Costa do Marfim|Ivory Coast|AF|wafr|B100
COL|Colômbia|Colombia|SA|lat|L55M30B15
CRC|Costa Rica|Costa Rica|NA|lat|L55M45
CRO|Croácia|Croatia|EU|balk|N55M45
CYP|Chipre|Cyprus|EU|gre|M90N10
CZE|Tchéquia|Czech Republic|EU|cze|N85M15
DEN|Dinamarca|Denmark|EU|sca|N88M7B5
DOM|República Dominicana|Dominican Republic|NA|lat|L50B40M10
ECU|Equador|Ecuador|SA|lat|L70M25B5
EGY|Egito|Egypt|AF|arab|A95B5
ESA|El Salvador|El Salvador|NA|lat|L80M20
ESP|Espanha|Spain|EU|esp|M80N14L4B2
EST|Estônia|Estonia|EU|bal|N97M3
FIN|Finlândia|Finland|EU|fin|N94M3B3
FRA|França|France|EU|fra|N42M26B19A11E2
GBR|Grã-Bretanha|United Kingdom|EU|anglo|N66B14S9M9E2
GEO|Geórgia|Georgia|AS|geo|M90N10
GER|Alemanha|Germany|EU|ger|N76M14A5B5
GRE|Grécia|Greece|EU|gre|M88N12
GUM|Guam|Guam|OC||T100
HKG|Hong Kong|Hong Kong|AS|chn|E95N5
HUN|Hungria|Hungary|EU|hun|N72M28
INA|Indonésia|Indonesia|AS|sea|T100
IND|Índia|India|AS|ind|S100
IRI|Irã|Iran|AS|per|A70M30
IRL|Irlanda|Ireland|EU|anglo|N94B4M2
ISR|Israel|Israel|AS|isr|M75A15N10
ITA|Itália|Italy|EU|ita|M76N18B4A2
JAM|Jamaica|Jamaica|NA|anglo|B95S5
JPN|Japão|Japan|AS|jpn|E98B2
KAZ|Cazaquistão|Kazakhstan|AS|kaz|N45E55
KOR|Coreia do Sul|South Korea|AS|kor|E100
KUW|Kuwait|Kuwait|AS|arab|A95B5
LAT|Letônia|Latvia|EU|bal|N97M3
LTU|Lituânia|Lithuania|EU|bal|N97M3
LUX|Luxemburgo|Luxembourg|EU|bel|N80M20
MAR|Marrocos|Morocco|AF|arab|A90B10
MAS|Malásia|Malaysia|AS|sea|T55E30S15
MDA|Moldávia|Moldova|EU|rou|M60N40
MEX|México|Mexico|NA|lat|L65M35
MKD|Macedônia do Norte|North Macedonia|EU|balk|M70N30
MLT|Malta|Malta|EU||M100
MON|Mônaco|Monaco|EU|fra|M60N40
NCL|Nova Caledônia|New Caledonia|OC||T50N50
NED|Holanda|Netherlands|EU|ned|N76B12M7T5
NGR|Nigéria|Nigeria|AF|wafr|B100
NOR|Noruega|Norway|EU|sca|N90M5B5
NZL|Nova Zelândia|New Zealand|OC|anglo|N76T14E6S4
PAK|Paquistão|Pakistan|AS|pak|S70A30
PAR|Paraguai|Paraguay|SA|lat|L55M45
PER|Peru|Peru|SA|lat|L70M25B5
POL|Polônia|Poland|EU|pol|N94M6
POR|Portugal|Portugal|EU|por|M85N8B7
ROU|Romênia|Romania|EU|rou|M60N40
RSA|África do Sul|South Africa|AF|rsa|N56B36S8
RUS|Rússia|Russia|EU|rus|N86M9E5
RWA|Ruanda|Rwanda|AF||B100
SEN|Senegal|Senegal|AF|wafr|B100
SGP|Singapura|Singapore|AS|chn|E75T15S10
SLO|Eslovênia|Slovenia|EU|balk|N75M25
SMR|San Marino|San Marino|EU|ita|M100
SRB|Sérvia|Serbia|EU|balk|N50M50
SUI|Suíça|Switzerland|EU|sui|N66M22B7S5
SVK|Eslováquia|Slovakia|EU|cze|N85M15
SWE|Suécia|Sweden|EU|sca|N82M8B7A3
SYR|Síria|Syria|AS|arab|A60M40
THA|Tailândia|Thailand|AS|tha|T100
TPE|Taiwan|Taiwan|AS|twn|E100
TUN|Tunísia|Tunisia|AF|arab|A92B8
TUR|Turquia|Turkey|AS|tur|M75A25
UAE|Emirados Árabes|United Arab Emirates|AS|arab|A100
UKR|Ucrânia|Ukraine|EU|ukr|N90M10
QAT|Catar|Qatar|AS|arab|A100
URU|Uruguai|Uruguay|SA|arg|M85L10B5
USA|Estados Unidos|United States|NA|usa|N50B19M10L9E7S5
UZB|Uzbequistão|Uzbekistan|AS|kaz|E45M55
VEN|Venezuela|Venezuela|SA|lat|L60M30B10
VIE|Vietnã|Vietnam|AS|vie|E50T50`.split(`
`)){let[t,n,r,i,a,o]=e.split(`|`);H[t]={code:t,name:n,en:r,cont:i,pool:a,look:[...o.matchAll(/([A-Z])(\d+)/g)].map(e=>[e[1],+e[2]])}}var dr=()=>Object.values(H).filter(e=>e.pool).sort((e,t)=>e.name.localeCompare(t.name,`pt`)),ei=class{s;constructor(e){this.s=e,this.s=e>>>0}next(){this.s=this.s+0x6d2b79f5>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}range(e,t){return e+(t-e)*this.next()}int(e,t){return Math.floor(this.range(e,t+1))}chance(e){return this.next()<e}norm(e=0,t=1){return e+t*Math.sqrt(-2*Math.log(1-this.next()))*Math.cos(6.283185307*this.next())}pick(e){return e[Math.floor(this.next()*e.length)]}weighted(e){let t=0;for(let n of e)t+=n[1];let n=this.next()*t;for(let t of e)if((n-=t[1])<=0)return t[0];return e[e.length-1][0]}shuffle(e){for(let t=e.length-1;t>0;t--){let n=Math.floor(this.next()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}},U=(e,t,n)=>e<t?t:e>n?n:e,W=(e,t,n)=>e+(t-e)*n,ti=Object.fromEntries(Object.entries({bra:`João,Pedro,Lucas,Gabriel,Matheus,Gustavo,Felipe,Rafael,Thiago,Bruno,Caio,Vinícius,Eduardo,Henrique,Leonardo,Daniel,Igor,Murilo,Enzo,Marcelo,Rodrigo,Otávio,Nicolas,Wesley,Luan,Davi|Almeida,Ribeiro,Carvalho,Nogueira,Barros,Teixeira,Moura,Cardoso,Rocha,Pires,Machado,Azevedo,Freitas,Batista,Siqueira,Coutinho,Peixoto,Queiroz,Zanetti,Bertolini,Schneider,Vasconcelos,Dutra,Meireles,Brandão,Lacerda,Sampaio,Tavares,Fontana,Takahashi,Guimarães,Damasceno`,arg:`Juan,Tomás,Santiago,Facundo,Nicolás,Mateo,Franco,Lautaro,Ignacio,Gonzalo,Valentín,Joaquín,Agustín,Federico,Lucio,Bautista,Hernán,Ezequiel,Máximo,Román,Thiago,Luciano|Aguirre,Benedetti,Bianchi,Cabral,Domínguez,Echeverría,Ferreyra,Galván,Giordano,Ibarra,Ledesma,Lombardi,Maldonado,Molinari,Navone,Olivera,Paz,Peralta,Quiroga,Rinaldi,Roldán,Sosa,Tagliani,Urquiza,Villalba,Zabala,Zárate,Correa,Basualdo,Moyano`,lat:`Diego,Andrés,Sebastián,Camilo,Alejandro,Cristian,Nicolás,Matías,Álvaro,Gonzalo,Rodrigo,Emilio,Ricardo,Santiago,Luis,Bruno,Adrián,Samuel,Esteban,Iván,Mauricio,Renzo,Hugo|Vargas,Rojas,Fuentes,Salazar,Mendoza,Cárdenas,Paredes,Castillo,Guerrero,Escobar,Herrera,Villegas,Rivas,Cáceres,Montero,Valdés,Sepúlveda,Araya,Quispe,Contreras,Zambrano,Osorio,Pacheco,Ortega,Barrios,Figueroa,Lozano,Carrasco,Benítez,Medina`,esp:`Pablo,Álvaro,Carlos,Javier,Alejandro,Daniel,Sergio,Hugo,Marc,Pol,Nicolás,Iker,Adrián,Miguel,Jordi,Bernat,Oriol,Mario,Rubén,David,Gonzalo,Izan,Unai|Romero,Navarro,Molina,Serrano,Ortiz,Vidal,Ferrer,Pujol,Casals,Iglesias,Gallego,Moreno,Campos,Soler,Vicente,Prieto,Cabrera,Roca,Llorente,Montoya,Santana,Bravo,Esteban,Pascual,Mercader,Rovira,Carballo,Echevarría,Lorenzo,Benavent`,por:`Tiago,Gonçalo,Francisco,Duarte,Diogo,Afonso,Martim,Henrique,Nuno,Rodrigo,Tomás,Rui,Miguel,Salvador|Marques,Figueiredo,Lopes,Pinto,Correia,Monteiro,Antunes,Baptista,Simões,Fonseca,Cunha,Leal,Matos,Esteves,Neves,Pacheco,Valente,Quintas`,ita:`Marco,Luca,Matteo,Andrea,Francesco,Lorenzo,Alessandro,Gianluca,Edoardo,Riccardo,Filippo,Giacomo,Stefano,Davide,Federico,Tommaso,Samuele,Niccolò,Gabriele,Jacopo,Simone,Enrico,Leonardo|Rossetti,Ferrari,Conti,Marchetti,Galli,Moretti,Barbieri,Rinaldi,Caruso,Fabbri,Pellegrini,Santoro,Martinelli,Vitale,Coppola,Gentile,De Luca,Ferrante,Bellini,Parisi,Sala,Bernardi,Grasso,Monti,Villa,Testa,Sartori,Neri,Fontana,Valentini,Donati,Orlandi`,fra:`Lucas,Hugo,Théo,Antoine,Maxime,Clément,Quentin,Baptiste,Adrien,Florian,Mathis,Enzo,Julien,Romain,Valentin,Nathan,Kylian,Yanis,Sacha,Tristan,Rayane,Gabin,Corentin|Moreau,Lefèvre,Girard,Mercier,Blanchard,Fontaine,Chevalier,Renard,Garnier,Lambert,Barbier,Perrin,Gauthier,Marchand,Dufour,Leroux,Benali,Diallo,Traoré,Guillot,Vasseur,Charpentier,Delorme,Colin,Marty,Bertin,Carpentier,Haddad,Mbaye,Roussel,Picard,Lemoine`,bel:`Arthur,Louis,Thomas,Jef,Wout,Noah,Simon,Michael,Joris,Ruben,Alexander,Gauthier,Kobe,Maxim,Niels|Peeters,Janssens,Maes,Jacobs,Willems,Claes,Goossens,Wouters,De Smet,Dubois,Lambert,Dupont,Vermeulen,Aerts,Hermans,Leclercq,Van Damme,Mertens`,ned:`Daan,Sem,Bram,Jesse,Lars,Thijs,Ruben,Sander,Niels,Jelle,Guy,Max,Stijn,Mats,Tim,Joost|De Vries,Bakker,Visser,Smit,Meijer,De Boer,Mulder,De Groot,Bos,Vos,Peters,Hendriks,Van Leeuwen,Dekker,Brouwer,De Wit,Dijkstra,Kok,Van der Meer,Vermeer,Kuipers`,ger:`Maximilian,Lukas,Jonas,Felix,Niklas,Tim,Jan,Moritz,Philipp,Leon,Julian,Finn,Tobias,Paul,Simon,Daniel,Louis,Marvin,Benedikt,Sebastian,Henri,Mats|Fischer,Weber,Wagner,Becker,Hoffmann,Schäfer,Koch,Bauer,Richter,Klein,Wolf,Neumann,Schwarz,Zimmermann,Krüger,Hartmann,Lange,Werner,Krause,Lehmann,Köhler,Kaiser,Vogel,Keller,Gruber,Huber,Steiner,Brandt,Seidel,Pohl`,sui:`Marc,Luca,Dominic,Leandro,Jérôme,Rémy,Nico,Jonas,Kilian,Mika,Fabio,Noah,Alexis,Sandro|Müller,Meier,Schmid,Frei,Brunner,Baumann,Gerber,Bernasconi,Favre,Rochat,Moser,Graf,Wyss,Zürcher,Bianchi,Suter,Kunz,Jaquet`,sca:`Oskar,Emil,Viktor,Elias,Magnus,Henrik,Lukas,Axel,Filip,Nikolai,Anders,Mikael,August,Isak,Jonathan,Leo,Sander,Kasper|Andersson,Johansson,Lindberg,Nilsson,Berg,Hansen,Olsen,Larsen,Pedersen,Solberg,Dahl,Haugen,Eriksson,Sandström,Holm,Nyström,Lund,Kristensen,Bakke,Ekström,Strand,Møller`,fin:`Eero,Otto,Patrik,Veli,Aleksi,Oskari,Juho,Lauri,Santeri,Mikko|Virtanen,Korhonen,Nieminen,Mäkinen,Laine,Heikkinen,Koskinen,Salminen,Rantanen,Karjalainen,Lehtonen,Niemi`,bal:`Mark,Daniil,Kristjan,Oliver,Rokas,Vilius,Edas,Robert,Artūrs,Kaspars,Markus,Tomas,Karl,Siim|Tamm,Saar,Mägi,Kask,Ozols,Kalniņš,Bērziņš,Liepiņš,Petrauskas,Kazlauskas,Jankauskas,Rebane,Ilves,Butkus,Vītols`,cze:`Jakub,Tomáš,Vojtěch,Ondřej,Martin,Petr,Adam,Lukáš,Filip,Marek,Dominik,Matěj,David,Jan,Šimon,Michal,Hynek|Novák,Dvořák,Černý,Procházka,Kučera,Veselý,Horák,Němec,Pokorný,Hájek,Král,Růžička,Beneš,Fiala,Sedláček,Doležal,Kolář,Krejčí,Urban,Vaněk,Blažek,Kováč,Baláž`,pol:`Jakub,Mateusz,Kacper,Michał,Szymon,Filip,Maks,Kamil,Olaf,Piotr,Daniel,Wojciech,Tomasz,Paweł|Kowalski,Wiśniewski,Wójcik,Kamiński,Lewandowski,Zieliński,Szymański,Woźniak,Dąbrowski,Kozłowski,Mazur,Krawczyk,Piotrowski,Grabowski,Pawlak,Michalski,Nowicki,Wrona`,hun:`Márton,Zsombor,Máté,Bence,Dávid,Péter,Attila,Gergely,Ádám,Botond|Nagy,Kovács,Tóth,Szabó,Horváth,Varga,Kiss,Molnár,Németh,Farkas,Balogh,Papp,Lakatos,Juhász`,rou:`Andrei,Ștefan,Vlad,Mihai,Alexandru,Radu,Cristian,Luca,Bogdan,Nicholas,Gabriel,Victor|Popescu,Ionescu,Popa,Dumitru,Stan,Stoica,Gheorghe,Rusu,Munteanu,Matei,Constantin,Marin,Dinu,Florea,Barbu,Lupu`,bul:`Alexander,Dimitar,Georgi,Ivan,Yanaki,Petar,Viktor,Nikolay,Stefan,Kaloyan|Ivanov,Georgiev,Dimitrov,Petrov,Nikolov,Hristov,Stoyanov,Todorov,Angelov,Kolev,Markov,Donchev`,balk:`Luka,Marko,Nikola,Filip,Stefan,Dušan,Miloš,Borna,Duje,Mirza,Ivan,Matej,Dino,Hamad,Bor,Žiga,Vuk,Lazar,Petar,Mili|Jovanović,Petrović,Nikolić,Marković,Đorđević,Ilić,Kovačević,Babić,Marić,Jurić,Vuković,Knežević,Bašić,Hadžić,Horvat,Novak,Zupan,Krajnc,Pavlović,Stanković,Tomić,Perić,Mitrović,Radić`,gre:`Giorgos,Dimitris,Petros,Stefanos,Aristotelis,Ioannis,Nikos,Kostas,Pavlos,Alexandros|Papadopoulos,Georgiou,Nikolaidis,Pappas,Karagiannis,Vlachos,Makris,Dimitriou,Angelopoulos,Oikonomou,Christodoulou`,rus:`Ivan,Alexey,Roman,Andrey,Pavel,Dmitry,Nikita,Egor,Maxim,Artem,Yaroslav,Timofey,Alibek,Konstantin,Ilya,Sergey,Bogdan|Volkov,Sokolov,Kuznetsov,Morozov,Lebedev,Kozlov,Novikov,Orlov,Belov,Gusev,Titov,Zaitsev,Fomin,Vinogradov,Baranov,Makarov,Kulikov,Safonov,Karpov,Larin,Tikhonov,Agafonov`,ukr:`Vitaliy,Oleksii,Illya,Denys,Eric,Volodymyr,Vladyslav,Yurii,Georgii,Oleg,Andriy|Shevchenko,Kovalenko,Bondarenko,Tkachenko,Kravchenko,Oliynyk,Lysenko,Marchenko,Savchuk,Polishchuk,Boyko,Melnyk,Rudenko`,geo:`Nikoloz,Giorgi,Saba,Luka,Sandro,Levan|Beridze,Kapanadze,Gelashvili,Lomidze,Maisuradze,Tsiklauri,Kvirikashvili`,arm:`Mikayel,Daniel,Hayk,Sedrak,Artur|Sargsyan,Harutyunyan,Grigoryan,Hakobyan,Petrosyan,Avagyan`,kaz:`Timur,Alexander,Dmitry,Denis,Beibit,Sergey,Amir,Khumoyun,Rustam,Grigoriy,Damir|Akhmetov,Kim,Omarov,Sadykov,Ibragimov,Karimov,Lomakin,Rakhimov,Yusupov,Zhukov,Nurlanov,Aliyev,Tashbulatov`,tur:`Mert,Yankı,Altuğ,Cem,Ergi,Berk,Kaan,Emre,Koray,Tuna|Yılmaz,Kaya,Demir,Çelik,Şahin,Yıldız,Aydın,Özdemir,Arslan,Doğan,Koç,Polat`,isr:`Yshai,Daniel,Edan,Orel,Jordan,Roi,Noam|Cohen,Levi,Mizrahi,Peretz,Friedman,Katz,Shapira,Ben Ami`,arab:`Aziz,Moez,Youssef,Karim,Mohamed,Adam,Reda,Elliot,Samir,Amr,Fares,Skander,Walid,Yassine,Omar,Taha|Benali,Mansouri,Trabelsi,Haddad,Bouzid,Cherif,El Amrani,Fathy,Hassan,Khalil,Saidi,Belkacem,Ounis,Zouari,Tazi,Mansour,Gharbi,Abdelaziz`,per:`Ali,Amir,Kasra,Hamed,Samyar|Rahimi,Karimi,Hosseini,Ahmadi,Yazdani,Moradi`,pak:`Muhammad,Aqeel,Shoaib,Huzaifa,Abdullah|Khan,Malik,Raza,Qureshi,Butt,Iqbal`,ind:`Arjun,Karan,Manish,Rohan,Dev,Siddharth,Aryan,Mukund,Digvijay,Aditya,Vishnu,Nitin,Rahul,Dhruv|Sharma,Singh,Reddy,Nair,Rawat,Kumar,Patel,Iyer,Verma,Rao,Chauhan,Mehta,Banerjee,Thakur,Suresh,Kapoor`,chn:`Yi,Hao,Zihan,Bowen,Yunlong,Jiaxin,Ming,Tian,Rui,Lei,Haoran,Kai,Zhe,Linang|Wang,Li,Zhang,Liu,Chen,Yang,Zhao,Huang,Zhou,Wu,Xu,Sun,Ma,Zhu,Hu,Lin,He,Guo,Luo,Zheng`,twn:`Yu-hsiou,Chun-hsin,Tung-lin,Kuan-yi,Jui-chen,Tsung-hao,Yi-jui|Hsu,Tseng,Wu,Huang,Lo,Yang,Liao,Hung,Chuang,Kuo`,jpn:`Yuki,Sho,Taro,Kaito,Ren,Shintaro,Hiroki,Ryo,Yuta,Riku,Naoki,Kei,Sora,Takeru,Jay,Hayato|Sato,Suzuki,Tanaka,Watanabe,Ito,Yamamoto,Nakamura,Kobayashi,Kato,Yoshida,Yamada,Sasaki,Matsumoto,Inoue,Kimura,Hayashi,Shimizu,Mori,Ikeda,Uchiyama,Okada,Fujita`,kor:`Min-jun,Ji-sung,Seong-chan,Dong-ju,Jae-hwan,Hyun-woo,Yun-seong,Woo-bin,San-hui,Ji-hoon|Kim,Lee,Park,Choi,Jung,Kang,Cho,Yoon,Jang,Lim,Shin,Hong,Nam`,tha:`Kasidit,Maximus,Wishaya,Pruchya,Thanapet,Yuttana,Pawit|Srisuk,Chaiyasit,Wongsa,Jaidee,Phromma,Saetang,Boonmee,Suksai`,sea:`Rifqi,Nathan,Justin,Christopher,Anthony,Gunawan,Mitsuki,Darrshan|Santoso,Wijaya,Tan,Lim,Rahman,Hidayat,Nugroho,Barki,Ismail,Leong`,vie:`Nam,Minh,Duc,Hoang,Quoc,Van|Nguyen,Tran,Le,Pham,Vu,Dang,Bui`,wafr:`Eliakim,Seydina,Emmanuel,Ibrahim,Moussa,Joseph,Samuel|Coulibaly,Ndiaye,Diop,Okafor,Adeyemi,Koné,Balogun,Touré,Sow`,rsa:`Kris,Philip,Alec,Khololwam,Leo,Joubert,Ruan,Sipho,Thando,Devin,Vaughn,Dylan|Van Wyk,Botha,Nel,Pretorius,Dlamini,Nkosi,Naidoo,Klaasen,Venter,Mokoena,Steyn,Jacobs,Montsi`,anglo:`Jack,Oliver,Harry,Charlie,Luke,Jacob,Ryan,Liam,Billy,Toby,Alex,Marcus,Blake,Tristan,Adam,Dane,Jay,Felix,Rinky,Joshua,Hamish,James,Callum,Aidan|Harris,Walker,Bennett,Clarke,Hughes,Turner,Parker,Morris,Cooper,Ward,Bailey,Murphy,Kelly,Fraser,Campbell,Mitchell,Barnes,Pearson,Hudson,Gibson,Doyle,Sweeney,Chambers,Palmer,Osborne,Whitaker,Okoro,Lawson,Marsh,Holt`,usa:`Ethan,Tyler,Brandon,Jackson,Mason,Logan,Colton,Aidan,Zachary,Nathan,Christian,Marcus,Elijah,Micah,Trevor,Austin,Garrett,Darius,Andre,Michael,Cooper,Alex,Nishesh,Tristan,Jordan,Caleb|Johnson,Miller,Davis,Anderson,Taylor,Thompson,Robinson,Lewis,Young,Hill,Adams,Nelson,Carter,Collins,Brooks,Reed,Bryant,Foster,Hayes,Coleman,Jenkins,Perry,Sullivan,Ramirez,Nguyen,Patel,Kim,Boyd,Holloway,Garner,Whitfield,Stewart`,can:`Liam,Gabriel,Vasek,Alexis,Justin,Ethan,Nicolas,Taha,Dan,Cleeve,Denis,Olivier,Benjamin|Tremblay,Gagnon,Roy,Bouchard,Martin,Wilson,MacDonald,Fraser,Singh,Chen,Campbell,Petrov,Lavoie,Harper,Okafor,Pelletier`}).map(([e,t])=>{let[n,r]=t.split(`|`);return[e,[n.split(`,`),r.split(`,`)]]})),ni=`Alexandre Zveroff|GER|30|198|T|HIC|0|D2
Yannick Sinder|ITA|26|191|A|HI|2|D2
Carlos Alcatraz|ESP|24|183|T|CGH|3|D2
Ben Skelton|USA|25|193|S|HG|2|C2
Danil Medvedoff|RUS|31|198|D|H|0|D2
Arthur Filz|FRA|23|185|A|CH|3|D2
Flavio Coboldi|ITA|25|183|A|CG|1|D2
Frances Tiafoso|USA|29|188|A|HG|0|D2
Tyler Fritzen|USA|30|196|S|HG|0|D2
Rafa Jodarte|ESP|21|191|A|CH|6|D2
Alex de Minuto|AUS|28|183|D|HG|0|D2
Novak Djokobit|SRB|40|188|T|HGI|0|D2
Tommy Paulson|USA|30|185|T|HG|0|D2
Jiri Lehecko|CZE|26|185|A|HI|1|D2
Jakub Mensikov|CZE|22|196|S|HI|5|D2
Alejandro Fokinha|ESP|28|183|T|C|0|D2
Felix Auger-Aliado|CAN|27|193|S|IH|0|D2
Casper Rude|NOR|29|183|A|C|0|D2
Brandon Nakamoto|USA|26|188|D|GH|1|D2
Francisco Cerundelo|ARG|29|185|A|C|0|D2
Lorenzo Musetto|ITA|25|185|T|C|1|D1
Holger Rúnico|DEN|24|188|A|CI|2|D2
Taylon Greekspur|NED|31|188|A|GI|0|D2
Karen Khachanoff|RUS|31|198|A|HC|0|D2
Andrei Rubliov|RUS|30|188|A|HC|0|D2
João Fonsêca Neto|BRA|21|186|A|CH|7|D2
Learner Tienn|USA|22|180|D|H|5|C2
Jack Drapper|GBR|26|193|A|HG|2|C2
Ugo Humbertin|FRA|29|188|A|IG|0|C2
Stefanos Tsitsipasso|GRE|29|193|A|C|0|D1
Tomas Machaco|CZE|27|183|T|H|0|D2
Alexei Popirin|AUS|28|196|S|H|0|D2
Denis Shapovaloff|CAN|28|185|A|IG|0|C1
Matteo Berretini|ITA|31|196|S|GC|0|D2
Gabriel Diallô|CAN|26|203|S|GH|2|D2
Alex Michelson|USA|23|193|A|H|3|D2
Sebastian Kordas|USA|27|196|A|HG|0|D2
Tomas Echeverri|ARG|28|196|A|C|0|D2
Luciano Darderio|ITA|25|183|A|C|1|D2
Giovanni Mpetshi-Pericardo|FRA|24|203|S|GI|2|D2
Sebastian Baes|ARG|27|170|D|C|0|D2
Alexandre Mullerin|FRA|30|183|T|C|0|D2
Hubert Hurkatz|POL|30|196|S|GI|0|D2
Nuno Borgês|POR|30|185|T|HC|0|D2
Jaume Munário|ESP|30|183|D|C|0|D2
Corentin Moutette|FRA|28|175|D|C|0|C2
Zizou Berg|BEL|28|185|A|H|0|D2
Miomir Kecmanovik|SRB|28|183|D|H|0|D2
Marcos Gironda|USA|34|180|D|H|0|D2
Fabian Marozsan-Kiss|HUN|28|193|A|C|0|D2
Alexander Bublique|KAZ|30|196|S|GI|0|D2
Joel Schwarzwald|AUT|21|183|T|C|6|C2
Martin Landaluz|ESP|21|191|A|CH|7|D2
Moïse Kouameh|FRA|18|191|A|HC|12|D2
Rei Sakamotto|JPN|21|195|S|H|7|D2
Federico Cinnà|ITA|20|185|A|C|8|D2
Darwin Branch|USA|20|191|S|HC|8|C2
Jan Kumstadt|CZE|20|188|A|H|8|D2
Nicolai Budkov Kjærlig|NOR|21|180|T|G|6|D2
Nicolas Jarrow|CHI|32|201|S|C|0|D2
Camilo Ugo Caramelli|ARG|28|185|D|C|0|D2
Mariano Navonne|ARG|26|178|D|C|0|D2
Arthur Rinderquech|FRA|32|196|S|IG|0|D2
Botic van de Zandschoen|NED|32|191|T|H|0|D2`.split(`
`).map(e=>e.split(`|`)),ri=2200,ii=[[1,93],[5,90],[10,87.5],[20,84],[50,79],[100,75],[200,69],[300,65],[500,59.5],[1e3,50],[1600,43],[2200,37]];function ai(e){for(let t=1;t<ii.length;t++)if(e<=ii[t][0]){let[n,r]=ii[t-1],[i,a]=ii[t],o=(Math.log(e)-Math.log(n))/(Math.log(i)-Math.log(n));return r+(a-r)*o}return 36}var oi=e=>{let t=0;for(let n=0;n<14;n++)t+=e.a[n]*on[n];return t},e=e=>e.split(` `).map(e=>[e.slice(0,3),+e.slice(3)*(e.startsWith(`MON`)?.25:1)]).filter(([e])=>H[e]?.pool),si={tour:e(`ESP132 ITA163 GER141 FIN26 GBR108 POL18 SUI18 USA286 BEL33 GRE11 AUS81 ARG126 CZE77 KAZ31 HKG9 POR35 CHN9 FRA267 AUT40 MON22 HUN13 SRB26 CAN44 NED46 CRO31 TPE2 CHI13 BRA57 PER13 NOR15 ESA18 LTU2 URU2 ECU7 SVK9 BIH7 IND9 NZL7 JPN7 EST2 BUL2 SWE15 LAT2 PAR4 GEO4 RSA2 DEN4 SLO2 RUS110 BLR11`),ch:e(`ARG142 BRA91 ESP115 KAZ11 FRA141 GER61 IND45 CZE72 COL21 USA180 BEL38 AUS82 CHI14 SRB23 JPN78 AUT34 CAN20 UZB5 ITA109 ISR5 TPE17 GBR103 SVK17 THA10 CHN25 BOL23 PER19 ROU17 LUX4 HUN9 LTU8 EST12 SUI39 POR22 PAR3 RSA9 CRO38 MEX25 SWE12 KOR14 POL34 FIN10 NED48 ECU19 GRE10 URU14 UKR21 TUN6 BUL23 NOR5 BIH9 GEO1 MON2 HKG5 DEN16 DOM3 VEN3 TUR17 MAR4 CIV3 LAT3 JAM1 MAS2 MDA1 NZL13 IRL1 SLO3 CRC1 CYP1 SYR1 ALG1 IRI1 RUS110 BLR12`),itf:e(`FRA151 BEL27 IRL9 GER110 GBR89 ROU43 SRB33 ITA184 ESP92 BUL23 SWE33 TUR28 TUN13 SVK10 USA175 JPN73 SLO19 KAZ12 CRO9 AUS71 LUX3 DEN10 FIN10 NOR12 NED51 SUI33 GEO6 AUT16 CZE36 IND45 UKR36 HUN15 CYP6 GRE15 POL29 ARG72 CHI10 MEX15 BRA55 LAT7 EGY13 URU3 THA16 ALG11 ARM5 ISR7 UZB8 VEN4 SEN2 KOR29 CHN30 POR27 MAR11 CAN15 COL12 MON2 KUW2 CIV1 HKG1 BIH5 DOM2 IRI7 TPE12 NZL20 RSA13 JAM1 EST6 ESA1 INA7 SYR3 LTU1 MAS2 CRC2 PER2 ECU1 BOL4 PAK2 MDA1 BER1 MKD3 PAR2 ANG1 MLT1 SGP1 RUS110 BLR12`)};function ci(e,t){let n=e<=100?[1,0,0]:e<=200?[.45,.55,0]:e<=300?[.15,.7,.15]:e<=500?[0,.5,.5]:[0,.12,.88],r=t.next();return t.weighted(r<n[0]?si.tour:r<n[0]+n[1]?si.ch:si.itf)}var li={A:[2,-1,-1,7,2,-5,-6,-4,0,-1,5,-4,0,-2],D:[-8,-2,6,-3,3,2,-6,2,8,9,-5,5,1,4],S:[10,7,-8,3,-4,-1,2,-5,-7,-4,6,-2,3,-2],T:[0,1,1,1,1,2,1,4,1,0,-2,0,0,3],V:[5,5,-4,-4,-5,9,15,8,-1,-4,0,-2,2,4]},ui=[[`A`,40],[`D`,20],[`S`,17],[`T`,19],[`V`,4]];function di(e,t,n,r=``){let i=`ARG ESP CHI BRA ITA PAR PER BOL URU COL ECU ROU SRB`.includes(e)?9:`AUS USA JPN CHN KOR CAN GBR`.includes(e)?-7:0,a=`GBR AUS`.includes(e)?8:i>0?-6:0,o={A:[2,2,-2,2],D:[0,6,-4,-3],S:[2,-7,7,6],T:[0,0,0,0],V:[0,-9,12,4]},s=[i<0?4:0,i,a,i>0?-5:2];return tn.map((e,i)=>Math.round(U(62+s[i]+o[t][i]+n.norm(0,7)+(r.includes(e)?13-r.indexOf(e)*3:0),30,98)))}function ea(e,t,n,r,i,a,o,s={}){let c=s.nat??ci(t,o),[l,u]=ti[H[c].pool],d=s.style??o.weighted(ui),f=s.h??Math.round(U(o.norm(d===`S`?194:d===`D`?181:186,5.5),168,211)),{fav:p,...m}=s;return{id:e,first:o.pick(l),last:o.pick(u),nat:c,born:+(2027+a/52-n-o.next()*.99).toFixed(2),h:f,hand:o.chance(.13)?`C`:`D`,bh:o.chance(.1)?1:2,style:d,a:function(e,t,n,r){let i=li[t].map((t,i)=>e+t+r.norm(0,3.4)+(i===z.SP?(n-186)*.32:i===z.SPD?(186-n)*.22:0));for(let t=0;t<3;t++){let t=e-oi({a:i});i=i.map(e=>U(e+t,12,99))}return i.map(e=>+e.toFixed(1))}(r,d,f,o),aff:di(c,d,o,p),pot:i,peak:o.range(22.5,26.5),form:o.norm(0,1.2),fat:10,inj:0,res:[],rank:t,pts:0,high:t,prev:t,face:Math.floor(o.next()*2**31),look:o.weighted(H[c].look),titles:[],busy:-999,w:0,l:0,...m}}var ta=(e,t)=>Math.floor(2027+t/52-e.born);function na(e,t,n,r){let i=U(ai(Math.max(1,n.next()**.92*1750))+n.norm(1,2.5),30,97),a=ea(e,ri,n.pick([17,17,18,18,19]),U(i-n.range(12,24)+(i>80?4:0),26,72),i,t,n,{nat:ci(i>78?80:i>70?180:i>60?420:1200,n)});for(let e=0;e<8&&r(a.first+a.last);e++){let[t,r]=ti[H[a.nat].pool];a.first=n.pick(t),a.last=e>4?`${n.pick(r)} ${n.pick(r)}`:n.pick(r)}return a}function ra(e,t,n){let r=2027+t/52-e.born,i=oi(e),a=0;r<e.peak+2?a=Math.max(0,e.pot-i)*(.3/13)*n.range(.4,1.6):r>30&&(a=-(.35+(r-30)*.32)/13*n.range(.4,1.6)),a+=n.norm(0,.12),function(e,t){for(let n=0;n<14;n++)e.a[n]=U(e.a[n]+t,10,99)}(e,a),r>28&&(e.a[z.SPD]-=.05,e.a[z.TAC]=Math.min(99,e.a[z.TAC]+.03))}var ia=(e,t)=>{e.sort((e,t)=>t-e);let n=0;for(let r=0;r<t&&r<e.length;r++)n+=e[r];return n};function aa(e,t,n,r){let i=[],a=[],o=0;for(let s of e)s[0]>n||s[0]<=t||(B[s[1]]?.cat===`Finals`?(o+=s[2],r?.add(s)):s[5]?i.push(s):(s[2]>0||r)&&a.push(s));if(i.length===0&&!r)return o+ia(a.map(e=>e[2]),18);i.sort((e,t)=>t[2]-e[2]),a.sort((e,t)=>t[2]-e[2]);let s=18-i.length,c=a.slice(0,Math.max(0,s)),l=a.slice(Math.max(0,s)),u=3,d=[];for(let e of[...i].reverse()){if(u>0&&B[e[1]].cat===`1000`){let t=l.findIndex(t=>t[2]>e[2]&&t[0]>e[0]&&(B[t[1]]?.cat===`500`||B[t[1]]?.cat===`250`));if(t>=0){d.push(l.splice(t,1)[0]),u--;continue}}d.push(e)}let f=o;for(let e of c)f+=e[2],r?.add(e);for(let e of d)f+=e[2],r?.add(e);return f}function oa(e,t){for(let n of e)n.res.length&&n.res.some(e=>e[0]<=t-60)&&(n.res=n.res.filter(e=>e[0]>t-60)),n.pts=aa(n.res,t-52,t),n.prev=n.rank;let n=[...e].sort((e,t)=>t.pts-e.pts||e.prev-t.prev);return n.forEach((e,t)=>{e.rank=t+1,e.pts>0&&e.rank<e.high&&(e.high=e.rank)}),n}var sa=(e,t,n)=>aa(e.res.filter(e=>e[4]===t),-1e9,n+3),ca={H:{base:.6,ws:.5,serve:[.42,.3,0,.18,0,0,.06,0,0,0,.04,0,0,0],ret:[0,0,.55,.05,.15,0,0,0,.15,0,0,.1,0,0],rally:[0,0,0,.26,.22,.04,.04,.04,.16,.09,.05,.06,0,.04]},C:{base:.47,ws:.35,serve:[.3,.36,0,.28,0,0,0,.02,0,0,.04,0,0,0],ret:[0,0,.5,.05,.15,0,0,0,.2,0,0,.1,0,0],rally:[0,0,0,.25,.19,.02,.01,.07,.18,.16,.06,.03,0,.03]},G:{base:.76,ws:.62,serve:[.45,.3,0,.1,0,.02,.12,0,0,0,.01,0,0,0],ret:[0,0,.6,0,.12,.08,0,0,.1,0,0,.1,0,0],rally:[0,0,0,.22,.18,.13,.15,.06,.12,.02,.03,.05,0,.04]},I:{base:.68,ws:.56,serve:[.46,.3,0,.16,0,0,.06,0,0,0,.02,0,0,0],ret:[0,0,.6,.04,.16,0,0,0,.1,0,0,.1,0,0],rally:[0,0,0,.29,.24,.04,.06,.02,.14,.05,.05,.07,0,.04]}},la=(e,t)=>{let n=0;for(let r=0;r<14;r++)n+=e[r]*t[r];return n},ua=.0165;function da(e,t,n){let r=n?e.a.map((e,t)=>e+n[t]):e.a,i=ca[t],a=e.form+(e.aff[tn.indexOf(t)]-65)*.13-Math.max(0,e.fat-30)*.11;return{s:la(r,i.serve)+a,r:la(r,i.ret)+a,g:la(r,i.rally)+a,nrv:r[z.NRV],sta:r[z.STA]}}function eo(e,t,n,r=0){let i=ca[n],a=i.base+r+ua*(i.ws*(e.s-t.r)+(1-i.ws)*(e.g-t.g));return U(1/(1+Math.exp(-a)),.2,.93)}var to=(e,t)=>{let n=1-e,r=t?e:e*e/(e*e+n*n);return e**4*(1+4*n+10*n*n)+20*e**3*n**3*r},no=e=>e.replace(/(\d+)-(\d+)/g,`$2-$1`),ro={best:3,games:6,noAd:!1,finalTB:7},io={best:5,games:6,noAd:!1,finalTB:10},ao={best:5,games:4,noAd:!0,finalTB:7},oo=class{f;sets=[];tbs=[];g=[0,0];p=[0,0];tb=!1;server;first;winner=-1;ptsWon=[0,0];brk=[0,0];brkCh=[0,0];tbFirst=0;constructor(e,t){this.f=e,this.server=this.first=t}setsWon(e){return this.sets.filter(t=>(t[0]>t[1]?0:1)===e).length}get isFinalSet(){return this.sets.length===this.f.best-1}get tbTarget(){return this.isFinalSet?this.f.finalTB:7}get court(){return(this.p[0]+this.p[1])%2}winsGame(e){let t=1-e;return this.f.noAd?this.p[e]>=3&&this.p[e]+1>this.p[t]:this.p[e]>=3&&this.p[e]-this.p[t]>=1}winsSetWithGame(e){let t=1-e,n=this.f.games,r=this.g[e]+1;return r>=n&&r-this.g[t]>=2||this.tb}gamePoint(e){if(this.tb){let t=1-e;return this.p[e]+1>=this.tbTarget&&this.p[e]+1-this.p[t]>=2}return this.winsGame(e)}setPoint(e){return this.gamePoint(e)&&this.winsSetWithGame(e)}matchPoint(e){return this.setPoint(e)&&this.setsWon(e)+1>this.f.best/2}breakPoint(){return!this.tb&&this.gamePoint(1-this.server)}key(){return this.matchPoint(0)||this.matchPoint(1)?`match`:this.setPoint(0)||this.setPoint(1)?`set`:this.breakPoint()?`break`:``}point(e){if(this.winner>=0)return`match`;let t=1-e;if(this.ptsWon[e]++,this.tb){if(this.p[e]++,this.p[e]>=this.tbTarget&&this.p[e]-this.p[t]>=2)return this.closeGame(e,this.p[t]);let n=this.p[0]+this.p[1];return this.server=Math.floor((n+1)/2)%2==0?this.tbFirst:1-this.tbFirst,`point`}return this.breakPoint()&&this.brkCh[1-this.server]++,this.winsGame(e)?(e!==this.server&&this.brk[e]++,this.closeGame(e,null)):(this.p[e]++,`point`)}closeGame(e,t){let n=1-e,r=this.tb;if(this.g[e]++,this.p=[0,0],this.server=r?1-this.tbFirst:1-this.server,r||this.g[e]>=this.f.games&&this.g[e]-this.g[n]>=2)return this.sets.push([...this.g]),this.tbs.push(t),this.g=[0,0],this.tb=!1,this.setsWon(e)>this.f.best/2?(this.winner=e,`match`):`set`;let i=this.f.games===4?3:6;return this.g[0]===i&&this.g[1]===i&&(this.tb=!0,this.tbFirst=this.server),`game`}labels(){if(this.tb)return[String(this.p[0]),String(this.p[1])];let e=[`0`,`15`,`30`,`40`],[t,n]=this.p;return t>=3&&n>=3?t===n?[`40`,`40`]:t>n?[`AD`,`40`]:[`40`,`AD`]:[e[t],e[n]]}text(e=0){return this.sets.map((t,n)=>`${t[e]}-${t[1-e]}${this.tbs[n]==null?``:`(${this.tbs[n]})`}`).join(` `)}};function so(e,t,n,r){let i=[[],[]];for(let e=0;e<4;e++){let t=[n[e*2],n[e*2+1]],a=e===0?0:r.int(0,1);i[0].push(t[a]),i[1].push(t[1-a])}return{ev:e,W:t,kind:`rr`,phase:`rr`,q:null,m:null,direct:n,seeds:n,wcs:[],lucky:[],groups:i,rr:[],rrDay:0,pending:null}}function co(e){let t=B[e.ev].cat;return t===`NextGen`?ao:t===`GS`&&e.phase===`m`?io:ro}var lo=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];function uo(e,t){return e.groups[t].map(t=>{let n=e.rr.filter(e=>e.a===t||e.b===t),r=0,i=0,a=0;for(let e of n){e.w===t&&r++;for(let n of e.s.split(` `)){let[r,o]=n.replace(/\(.*\)/,``).split(`-`).map(Number),s=e.w===t?1:-1;i+=Math.sign(r-o)*s,a+=(r-o)*s}}return{id:t,w:r,l:n.length-r,sets:i,games:a}}).sort((e,t)=>t.w-e.w||t.sets-e.sets||t.games-e.games)}function es(e,t,n,r=-1,i){let a=B[e.ev];if(e.phase===`end`)return;let o=new Map,s=e=>{let n=o.get(e);return n||o.set(e,n=da(t(e),a.surf)),n},c=(o,c)=>{if(o===r||c===r){let e=o===r?c:o;return[i.won?r:e,i.score]}let l=function(e,t,n,r,i,a){let o=eo(e,t,n,r),s=eo(t,e,n,r),c=[to(o,i.noAd),to(s,i.noAd)],l=+!!a.chance(.5),u=0,d=[0,0],f=[],p=i.games===4?3:6;for(;d[0]<=i.best/2-.5&&d[1]<=i.best/2-.5;){let e=[0,0],t=``;for(;;){if(e[0]===p&&e[1]===p){let n=d[0]+d[1]===i.best-1?i.finalTB:7,r=[0,0],c=0;for(;!((r[0]>=n||r[1]>=n)&&Math.abs(r[0]-r[1])>=2);){let e=Math.floor((c+1)/2)%2==0?l:1-l,t=a.chance(e===0?o:s)?e:1-e;r[t]++,c++}let f=r[0]>r[1]?0:1;e[f]++,l=1-l,u++,t=`(${Math.min(r[0],r[1])})`;break}if(e[a.chance(c[l])?l:1-l]++,l=1-l,u++,(e[0]>=i.games||e[1]>=i.games)&&Math.abs(e[0]-e[1])>=2)break}d[e[0]>e[1]?0:1]++,f.push(`${e[0]}-${e[1]}${t}`)}return{w:d[0]>d[1]?0:1,score:f.join(` `),games:u}}(s(o),s(c),a.surf,a.speed,co(e),n),u=l.w===0?o:c,d=t(o),f=t(c),p=l.games*(a.surf===`C`?.42:.36);return d.fat=Math.min(95,d.fat+p*(1.3-d.a[9]/200)),f.fat=Math.min(95,f.fat+p*(1.3-f.a[9]/200)),u===o?(d.w++,f.l++):(f.w++,d.l++),[u,l.w===0?l.score:no(l.score)]};if(e.kind===`rr`&&e.phase===`rr`){let t=lo[e.rrDay],n=e.groups.flatMap(e=>t.map(([t,n])=>[e[t],e[n]])),a=n.find(e=>e.includes(r));if(a&&!i){e.pending={opp:a[0]===r?a[1]:a[0],idx:0,code:12,label:`Grupos, dia ${e.rrDay+1}`};return}for(let[t,r]of n){let[n,i]=c(t,r);e.rr.push({a:t,b:r,w:n,s:i,d:e.rrDay})}if(e.pending=null,e.rrDay++,e.rrDay===3){let t=uo(e,0),n=uo(e,1);e.m={r:[[t[0].id,n[1].id,n[0].id,t[1].id]],s:[]},e.phase=`m`}return}if(e.phase===`q`&&!e.q){ts(e,t,n);return}let l=e.phase===`q`?e.q:e.m,u=l.r[l.r.length-1],d=r>=0?u.indexOf(r):-1;if(d>=0&&!i&&u[d^1]>=0){let t=e.phase===`q`?ur(a).qr-(l.r.length-1):Math.log2(u.length);e.pending={opp:u[d^1],idx:d,code:e.phase===`q`?7+t:t};return}let f=[],p=[];for(let e=0;e<u.length;e+=2){let t=u[e],n=u[e+1];if(t<0||n<0){f.push(t<0?n:t),p.push(``);continue}let[r,i]=c(t,n);f.push(r),p.push(i)}l.r.push(f),l.s.push(p),e.pending=null,e.phase===`q`&&l.r.length>ur(a).qr?ts(e,t,n):e.phase===`m`&&f.length===1&&(e.phase=`end`)}function ts(e,t,n){let r=B[e.ev],i=ur(r),a=e.q?e.q.r[e.q.r.length-1].filter(e=>e>=0):[],o=[...e.direct,...a];o.length<r.draw&&e.q&&(e.lucky=e.q.r[e.q.r.length-2].filter(e=>e>=0&&!a.includes(e)).sort((e,n)=>t(e).rank-t(n).rank).slice(0,r.draw-o.length),o=o.concat(e.lucky)),o=o.slice(0,r.draw).sort((e,n)=>t(e).rank-t(n).rank),e.seeds=o.slice(0,i.seeds),e.m={r:[function(e,t,n,r){let i=Array(t).fill(-2),a=function(e,t,n){let r=[0,e-1];for(let i=e/4;r.length<t&&i>=2;i/=2){let t=[];for(let n=0;n<e/i;n++){if(r.some(e=>Math.floor(e/i)===n))continue;let a=n<e/i/2,o=i===e/4?a:!a;t.push(o?n*i:n*i+i-1)}r.push(...n.shuffle(t))}return r.slice(0,t)}(t,n,r),o=t-e.length,s=Math.min(n,e.length);for(let t=0;t<s;t++)i[a[t]]=e[t];let c=o;for(let e=0;e<s&&c>0;e++,c--)i[a[e]^1]=-1;let l=[];for(let e=0;e<t;e++)i[e]===-2&&l.push(e);if(r.shuffle(l),c>0){let e=l.filter(e=>e%2==0).slice(0,c);for(let t of e)i[t]=-1,c--}let u=r.shuffle(e.slice(s)),d=0;for(let e of l)i[e]===-2&&(i[e]=d<u.length?u[d++]:-1);return i}(o,i.slots,i.seeds,n)],s:[]},e.phase=`m`}var ns=e=>e.W+B[e.ev].len+ +!!tr(B[e.ev].cat),rs=e=>2027+Math.floor(e/52),is=e=>(e%52+52)%52,as=e=>{let t=new Map;for(let n of e.players)t.set(n.id,n);return t},os={GS:60,1e3:40,500:34,250:64,Finals:1,NextGen:1,CH175:72,CH125:135,CH100:175,CH75:250,CH50:350,M25:620,M15:1150},ss={500:.95,250:.85,M15:.8};function cs(e,t,n=!0){let r=e.W,i=ln[is(r)].filter(e=>e.cat!==`Finals`&&e.cat!==`NextGen`),a=new Map,o=new Map;for(let e of i){let t=ur(e);a.set(e.id,[]),o.set(e.id,tr(e.cat)?e.draw+6:e.draw+t.qsize-t.q+1)}let s=i.find(e=>e.cat===`GS`||e.cat===`1000`),c=[],l=[...e.players].sort((e,t)=>e.rank-t.rank);for(let u of l){if(u.busy>r||u.inj>0||n&&u.id===e.me)continue;let l=u.rank;if(s){let e=o.get(s.id),n=a.get(s.id);if(n.length<e&&t.chance(s.cat===`GS`?.98:s.mand?.96:.86)){n.push(u.id);continue}if(l<90)continue}let d=U((l<=10?.42:l<=120?.72:l<=500?.68:.52)-Math.max(0,u.fat-35)*.018,.04,.9);if(!t.chance(d)){l>60&&c.push(u);continue}let f=0,p=null,m=Math.log(l),h=H[u.nat].cont;for(let e of i){if(e===s||a.get(e.id).length>=o.get(e.id))continue;let n=(m-Math.log(os[e.cat]))/(ss[e.cat]??.62),r=Math.exp(-.5*n*n)*(1+(u.aff[tn.indexOf(e.surf)]-62)*.018);e.nat===u.nat?r*=1.9:H[e.nat].cont===h?r*=1.25:l>300&&(r*=.6),l<=50&&!er(e.cat)?r*=.12:l<=140&&er(e.cat)&&(r*=2.2),(r*=t.range(.5,1.5))>f&&(f=r,p=e)}p&&f>.02?a.get(p.id).push(u.id):l>60&&c.push(u)}for(let e of i){let t=a.get(e.id),n=tr(e.cat)?56:o.get(e.id)-3;if(er(e.cat)&&t.length>=n-6)continue;let r=er(e.cat)?60:tr(e.cat)?e.cat===`M15`?1350:1050:os[e.cat]*.7;for(let e=0;e<c.length&&t.length<n;e++)c[e].rank>=r&&c[e].fat<60&&(t.push(c[e].id),c.splice(e--,1))}return a}function ls(e,t,n,r,i){let a=ur(t),o=[...n].sort((e,t)=>r(e).rank-r(t).rank),s=t.draw-a.wc-a.q,c=o.slice(0,s),l=o.slice(s),u=n=>{let a=r(n),o=ta(a,e.W);return(a.nat===t.nat?40:0)+(o<=20?14:0)+(a.high<60?8:0)+a.pot*.25-Math.log(a.rank)*5+i.range(0,10)},d=l.map(e=>[u(e),e]).sort((e,t)=>t[0]-e[0]).slice(0,a.wc).map(e=>e[1]),f=a.qsize,p=l.filter(e=>!d.includes(e)),m=p.slice(f),h;return p=p.slice(0,f),n.includes(e.me)&&(m.includes(e.me)&&tr(t.cat)?(p[p.length-1]=e.me,h=`qualy`):h=c.includes(e.me)?`direct`:d.includes(e.me)?`wc`:p.includes(e.me)?`qualy`:`out`),o.length>=s&&(e.cuts[t.id]=[r(c[c.length-1]).rank,p.length>=f-1?Math.max(...p.filter(t=>t!==e.me).map(e=>r(e).rank)):9999]),{live:function(e,t,n,r,i,a){let o=ur(B[e]),s={ev:e,W:t,kind:`ko`,phase:`q`,q:null,m:null,direct:[...n,...r],seeds:[],wcs:r,lucky:[],pending:null};return i.length&&(s.q={r:[function(e,t,n,r){let i=2**n,a=Array(t*i).fill(-2),o=e.slice(0,t),s=r.shuffle(e.slice(t,t*2)),c=r.shuffle(e.slice(t*2));o.forEach((e,t)=>a[t*i]=e),s.forEach((e,t)=>a[t*i+i-1]=e);let l=t*i-e.length;for(let e=0;e<t&&l>0;e++,l--)a[e*i+1]===-2&&(a[e*i+1]=-1);for(let e=0;e<t&&l>0;e++){let t=e*i+i-2;a[t]===-2&&(a[t]=-1,l--)}for(let e=0;e<a.length;e++)a[e]===-2&&(a[e]=c.length?c.pop():-1);return a}(i,o.q,o.qr,a)],s:[]}),s}(t.id,e.W,c,d,p,i),meStatus:h}}function us(e,t,n){let r=B[t.ev],i=rs(t.W),a=function(e){let t=B[e.ev],n=new Map;if(e.kind===`rr`){let r=t.cat===`NextGen`,i=r?cr:sr;for(let t of e.direct){let a=e.rr.filter(e=>e.w===t).length,o=a*ir.win,s=i.app+a*i.win,c=12;e.m.r[0].includes(t)&&(c=2),e.m.r[1]?.includes(t)&&(c=1,o+=ir.sf,s+=i.sf),e.m.r[2]?.includes(t)&&(c=0,o+=ir.f,s+=i.f),n.set(t,{id:t,pts:r?0:o,money:s,code:c,mand:!1})}return[...n.values()]}let r=rr(t),i=or(t),a=ur(t);if(e.q){let t=e.q.r;for(let e of t[0])if(e>=0){let o=0;for(;o+1<t.length&&t[o+1].includes(e);)o++;let s=a.qr-o;n.set(e,{id:e,pts:r.q[s],money:s>0?i.q[s-1]??0:0,code:7+s,mand:!1})}}let o=e.m.r,s=Math.log2(a.slots),c=new Set(e.wcs);for(let e of o[0])if(e>=0){let a=0;for(;a+1<o.length&&o[a+1].includes(e);)a++;let l=s-a,u=+(o[0][o[0].indexOf(e)^1]<0),d=a===u?s:l,f=r.m[d]??0;a===u&&c.has(e)&&(t.cat===`GS`||t.cat===`1000`)&&(f=0);let p=n.get(e);n.set(e,{id:e,pts:f+(p&&p.code===7?p.pts:0),money:i.m[l]??0,code:l,mand:t.mand})}return[...n.values()]}(t),o=ns(t);for(let e of a){let a=n(e.id);a.res.push([o,r.id,e.pts,e.code,i,+!!e.mand]),r.len>1&&e.code<=4&&(a.busy=t.W+r.len),e.code===0&&a.titles.push([i,r.id])}let s=t.m.r,c=s[s.length-1][0],l=s[s.length-2].find(e=>e!==c);return(e.champs[i]??={})[r.id]=[c,l,t.m.s[t.m.s.length-1][0]],e.lastWeek.push({ev:r.id,champ:c,fin:l,score:t.m.s[t.m.s.length-1][0]}),a}function ds(e,t){let n=rs(e.W),r=e.players;return t===`NextGen`&&(r=r.filter(e=>Math.floor(e.born)>=n-20)),r.filter(e=>e.inj<=0).map(t=>[sa(t,n,e.W),t]).sort((e,t)=>t[0]-e[0]||e[1].rank-t[1].rank).slice(0,8).map(e=>e[1])}function ec(e,t,n,r){let i=as(e),a=e=>i.get(e),o=r??cs(e,t),s=n?.ev;for(let[n,r]of o){if(n===s||r.length<8)continue;let{live:i}=ls(e,B[n],r,a,t);for(;i.phase!==`end`;)es(i,a,t);us(e,i,a)}for(let n of ln[is(e.W)])if((n.cat===`Finals`||n.cat===`NextGen`)&&n.id!==s){let r=so(n.id,e.W,ds(e,n.cat).map(e=>e.id),t);for(;r.phase!==`end`;)es(r,a,t);us(e,r,a)}}function tc(e,t){for(let n of e.players)n.id!==e.me&&(n.fat=Math.max(5,n.fat*.62-2),n.form=U(n.form*.9+t.norm(0,.75),-4,4),n.inj>0?n.inj--:t.chance(.004+n.fat*5e-5)&&(n.inj=t.int(1,4)*t.int(1,5)),(e.W+n.id)%4==0&&ra(n,e.W,t));e.W++,is(e.W)===0&&function(e,t){let n=e.W,r=[];for(let i of e.players){let a=ta(i,n),o=0;i.id!==e.me&&(a>=41?o=1:a>=33?o=.1+(a-33)*.07+(i.rank>120?.25:0):a>=23&&i.rank>500?o=U(.05+(a-22)*.035+(i.rank-500)/5200,0,.75):a>=20&&i.rank>1300&&(o=.14)),t.chance(o)?(i.titles.length||i.high<=200)&&(e.names[i.id]=[i.first,i.last,i.nat]):r.push(i)}let i=new Set(r.map(e=>e.first+e.last));for(;r.length<ri;){let a=na(e.nextId++,n,t,e=>i.has(e));a.rank=a.prev=r.length+1,a.high=9999,i.add(a.first+a.last),r.push(a)}e.players=r;let a=rs(n);for(let t of Object.keys(e.champs))if(+t<a-2)for(let n of Object.keys(e.champs[+t]))er(B[+n].cat)||delete e.champs[+t][+n]}(e,t);let n=oa(e.players,e.W);n[0].pts&&e.no1[e.no1.length-1]?.[1]!==n[0].id&&e.no1.push([e.W,n[0].id]),e.players=n}function nc(e){let t=new ei(e.seed);e.lastWeek=[],ec(e,t,null),tc(e,t),e.seed=t.s}var rc=null,ic=!0,ac=null,oc=e=>{ic=e};function sc(){try{if((rc??=new AudioContext).resume(),!ac){ac=rc.createBuffer(1,rc.sampleRate,rc.sampleRate);let e=ac.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}}catch{}}function cc(e,t,n,r,i=`bandpass`,a=0){if(!rc||!ac||!ic)return;let o=rc.currentTime+a,s=rc.createBufferSource(),c=rc.createBiquadFilter(),l=rc.createGain();s.buffer=ac,s.loop=!0,c.type=i,c.frequency.value=e,c.Q.value=t,l.gain.setValueAtTime(r,o),l.gain.exponentialRampToValueAtTime(5e-4,o+n),s.connect(c).connect(l).connect(rc.destination),s.start(o,Math.random()*.5),s.stop(o+n)}function lc(e,t,n){if(!rc||!ic)return;let r=rc.currentTime,i=rc.createOscillator(),a=rc.createGain();i.frequency.setValueAtTime(e,r),i.frequency.exponentialRampToValueAtTime(e*.5,r+t),a.gain.setValueAtTime(n,r),a.gain.exponentialRampToValueAtTime(5e-4,r+t),i.connect(a).connect(rc.destination),i.start(r),i.stop(r+t)}var uc={hit(e,t){let n=Math.min(1,e/55);cc(t?2600:900+n*700,1.2,.07,.25+n*.5),lc(t?260:190+n*90,.08,.2+n*.3)},bounce(e){e===`C`?cc(500,.7,.09,.16,`lowpass`):e===`G`?cc(320,.6,.06,.16,`lowpass`):(cc(1300,1,.04,.14),lc(150,.05,.12))},net(){cc(300,.8,.18,.3,`lowpass`)},crowd(e,t){if(!e){if(t)for(let e=0;e<6;e++)cc(1500,1.5,.05,.05,`bandpass`,.15+e*.13+Math.random()*.05);return}let n=e*(t?26:12);for(let r=0;r<n;r++)cc(1200+Math.random()*900,1.4,.05,.035*e,`bandpass`,Math.random()*(t?1.8:.9));cc(700,.4,t?1.8:.8,.035*e)}},dc={coach:`Técnico`,fit:`Preparador físico`,physio:`Fisioterapeuta`,mental:`Psicólogo`},el=[{id:`saibro`,name:`Escola do saibro`,desc:`Topspin, pernas e paciência no saibro.`,at:[z.FH,z.STA,z.SPD],styles:[`D`,`A`,`T`],match:{[z.STA]:3,[z.FH]:1},surf:`C`},{id:`saque`,name:`Primeiro saque`,desc:`Mecânica, potência e percentual de saque.`,at:[z.SP,z.SA],styles:[`S`,`V`,`A`],match:{[z.SP]:2,[z.SA]:3}},{id:`rede`,name:`Subida à rede`,desc:`Transição, voleio e toque.`,at:[z.VO,z.TO,z.SL],styles:[`V`,`S`,`T`],match:{[z.VO]:4},surf:`G`},{id:`forehand`,name:`Forehand dominante`,desc:`Constrói o ponto em volta do forehand.`,at:[z.FH,z.STR],styles:[`A`,`S`],match:{[z.FH]:3}},{id:`devolucao`,name:`Devolução agressiva`,desc:`Leitura de saque e pressão no segundo.`,at:[z.RT,z.TAC],styles:[`D`,`T`,`A`],match:{[z.RT]:3}},{id:`backhand`,name:`Backhand na paralela`,desc:`Backhand que muda a direção do rali.`,at:[z.BH,z.FOC],styles:[`D`,`T`],match:{[z.BH]:3}},{id:`muralha`,name:`Muralha`,desc:`Consistência, defesa e contra-ataque.`,at:[z.FOC,z.SPD,z.STA],styles:[`D`],match:{[z.FOC]:3,[z.SPD]:1}},{id:`grama`,name:`Especialista em grama`,desc:`Slice, saque aberto e pontos curtos.`,at:[z.SL,z.SA,z.VO],styles:[`V`,`S`],match:{[z.SL]:3,[z.SA]:1},surf:`G`},{id:`indoor`,name:`Ritmo de indoor`,desc:`Bola na subida e golpes retos.`,at:[z.BH,z.FH,z.TAC],styles:[`A`,`S`],match:{[z.BH]:1,[z.FH]:1,[z.TAC]:2},surf:`I`},{id:`dura`,name:`Primeiro golpe`,desc:`Saque mais um, na quadra dura.`,at:[z.SA,z.FH],styles:[`A`,`S`,`T`],match:{[z.SA]:1,[z.FH]:2},surf:`H`},{id:`estrategista`,name:`Estrategista`,desc:`Plano de jogo para cada adversário.`,at:[z.TAC,z.TO],styles:[`T`,`V`,`D`],match:{[z.TAC]:5,[z.NRV]:1}},{id:`formador`,name:`Formador de jovens`,desc:`Tudo evolui mais rápido até os 21 anos.`,at:[],styles:[`A`,`D`,`S`,`T`,`V`],match:{}}],tl=e=>el.find(t=>t.id===e),nl=[{id:`saque`,name:`Saque`,at:[z.SP,z.SA],desc:`Potência e precisão`},{id:`fundo`,name:`Fundo de quadra`,at:[z.FH,z.BH],desc:`Forehand e backhand`},{id:`devolucao`,name:`Devolução`,at:[z.RT,z.TAC],desc:`Devolução e leitura`},{id:`rede`,name:`Rede e toque`,at:[z.VO,z.TO,z.SL],desc:`Voleio, curta e slice`},{id:`fisico`,name:`Físico`,at:[z.SPD,z.STA,z.STR],desc:`Velocidade, resistência, força`},{id:`mental`,name:`Mental`,at:[z.FOC,z.NRV],desc:`Foco e frieza`}],rl={coach:1,fit:.55,physio:.5,mental:.42};function il(e,t,n,r,i){let a=i??ci(r.int(30,400),r),o=Math.round((60+2**(n/11.2)*26)*rl[t]*r.range(.85,1.15)/10)*10,s=t===`coach`?r.shuffle(el.map(e=>e.id)).slice(0,n>45?2:1):[],c=t===`coach`?s[0]?r.pick(tl(s[0]).styles):r.pick([`A`,`D`,`S`,`T`]):void 0;return{id:e,role:t,...function(e,t){let[n,r]=ti[H[t].pool];return{first:e.pick(n),last:e.pick(r),nat:t,face:e.int(1,2**30),look:e.weighted(H[t].look)}}(r,a),age:r.int(33,66),lv:n,wage:o,minRank:n>85?60:n>72?200:n>58?500:n>42?1100:9999,style:c,skills:s}}function al(e,t){let n=e.user,r=[],i=e.W*100+10;for(let e=0;e<10;e++)r.push(il(i++,`coach`,U(Math.round(18+e*7.6+t.range(-5,5)),15,97),t));for(let e of[`fit`,`physio`,`mental`])for(let n=0;n<4;n++)r.push(il(i++,e,U(Math.round(24+n*20+t.range(-7,7)),15,96),t));n.market=r,n.marketW=e.W}var ol=(e,t,n=`info`)=>{e.user.news.unshift({W:e.W,t,k:n}),e.user.news.length=Math.min(e.user.news.length,60)};function sl(e,t,n){let r=e.user;(n=Math.round(n))&&(r.money+=n,r.tx.unshift({W:e.W,what:t,v:n}),r.tx.length=Math.min(r.tx.length,220))}var cl=(e,t)=>e?(e.style===t?.6:.15)+(e.skills.some(e=>tl(e).styles.includes(t))?.4:0):0;function ll(e,t){let n=Array(14).fill(0),r=e.staff.coach,i=cl(r,t.style);if(r)for(let e of r.skills)for(let[t,a]of Object.entries(tl(e).match))n[+t]+=a*i*(.5+r.lv/130);return e.staff.mental&&(n[z.NRV]+=e.staff.mental.lv*.05,n[z.FOC]+=e.staff.mental.lv*.025),e.staff.fit&&(n[z.STA]+=e.staff.fit.lv*.03),n}function ul(e,t,n,r,i=0){let a=e.user,o=2027+e.W/52-t.born,s=a.staff.coach,c=Array(14).fill(0),l=a.focus.map(e=>nl.find(t=>t.id===e)),u=o<20?1.2:o<23?1.05:o<26?.8:o<29?.5:o<32?.28:.12,d=[0,.7,1,1.28][a.load]*n,f=s?.skills.includes(`formador`)&&o<21.5?1.12:1,p=(.36+(s?s.lv*.0078*(.72+.28*cl(s,t.style)):0))*u*f,m=oi(t),h=U((t.pot-m)/26,0,1.15);for(let e=0;e<14;e++){let n=.17*d;l[0].at.includes(e)&&(n+=1.42*d/Math.sqrt(l[0].at.length)),l[1].at.includes(e)&&(n+=.86*d/Math.sqrt(l[1].at.length)),n+=i*.085,s?.skills.some(t=>tl(t).at.includes(e))&&(n*=1.28),e>=z.SPD&&e<=z.STR&&a.staff.fit&&(n*=1+a.staff.fit.lv*.006),(e===z.FOC||e===z.NRV)&&a.staff.mental&&(n*=1+a.staff.mental.lv*.007);let u=U((t.pot+12-t.a[e])/22,0,1.1);c[e]=p*n*(.25+.75*h)*u*r.range(.7,1.3)*.62,o>30&&(c[e]-=(.006+(o-30)*.006)*(e>=z.SPD&&e<=z.STR?1.8:1)*(1-(a.staff.fit?.lv??0)*.004)),t.a[e]=U(t.a[e]+c[e],10,99)}return c}var dl=(e,t)=>e===t?0:H[e].cont===H[t].cont?1:2;function eu(e,t,n){let r=dl(e.nat,t.nat),i=Object.keys(n.staff).length,a=e.rank<100?2.6:e.rank<250?1.5:1,o=1+(e.rank<400?i:0);return{travel:Math.round([90,260,640][r]*(.4+.6*o)*a/10)*10,stay:er(t.cat)?Math.round(140*(o-1)*a):Math.round((t.cat.startsWith(`CH`)?120:190)*(.5+.5*o))}}var tu=e=>Object.values(e.staff).reduce((e,t)=>e+(t?.wage??0),0),nu=[`Corda Norte`,`Vento Sul`,`Mar Alto`,`Aresta`,`Linha 13`,`Oficina Lobo`,`Trama`,`Cais`,`Ponto & Vírgula`,`Meridiano`,`Quintal`,`Farol`],ru=[[800,90],[400,280],[200,900],[100,3200],[50,9500],[20,28e3],[10,65e3],[3,16e4]];function iu(e,t,n){let r=e.user,i=ru[t][1];for(let e=0;e<=t;e++)r.tiers.includes(e)||r.tiers.push(e);let[a,o]=n.shuffle([...nu]);r.offers=[{name:a,week:Math.round(i*n.range(.95,1.15)),win:0,until:0,tier:t},{name:o,week:Math.round(i*.55),win:Math.round(i*n.range(.55,.75)),until:0,tier:t}],ol(e,`Duas propostas de patrocínio na mesa. Veja em Finanças.`,`ok`)}function au(e,t,n){if(n.cat===`Finals`||n.cat===`NextGen`)return(e.W%52+52)%52===n.w?ds(e,n.cat).some(e=>e.id===t.id)?`direto`:`fora`:`convite`;let r=e.cuts[n.id],i=t.pts?t.rank:9999;return r?t.pts&&i<=r[0]?`direto`:n.cat===`M15`||n.cat===`M25`?(n.cat===`M15`||t.pts>0||r[1],`quali`):r[1]>=9999?t.pts?`quali`:`fora`:i<=r[1]?`quali`:`fora`:n.cat===`M15`?`quali`:`fora`}var t=`#1d1815`,n=`#3a271b`,r=`#5d4029`,lu=`#8a6440`,uu=`#c19a5b`,du=`#dcbf85`,ed={N:{skin:[`#f3d3bd`,`#efc9ae`,`#f6dccb`,`#eac0a2`],hair:[[n,20],[r,30],[lu,22],[uu,16],[du,6],[`#9a4a24`,6]],hs:[[`curto`,20],[`lado`,20],[`topete`,14],[`franja`,12],[`onda`,12],[`longo`,7],[`cacho`,6],[`espetado`,6],[`careca`,3]],eye:[`#4d7894`,`#5f7f5b`,`#6b5a3c`,`#54402d`],nose:[.7,1],lip:[.7,1],epi:0,beard:.42,brow:.85},M:{skin:[`#e6b896`,`#dba882`,`#ecc5a5`,`#d49e76`],hair:[[t,35],[n,40],[r,20],[lu,5]],hs:[[`curto`,22],[`lado`,16],[`topete`,16],[`onda`,16],[`cacho`,12],[`longo`,9],[`franja`,6],[`careca`,3]],eye:[`#3f2c1f`,`#54402d`,`#5b6240`],nose:[.85,1.15],lip:[.8,1.05],epi:0,beard:.58,brow:1.1},L:{skin:[`#c98f66`,`#bb8057`,`#d6a079`,`#ac7149`],hair:[[t,70],[n,30]],hs:[[`curto`,28],[`topete`,18],[`cacho`,14],[`lado`,12],[`espetado`,10],[`onda`,10],[`longo`,4],[`raspado`,4]],eye:[`#2f2118`,`#3f2c1f`],nose:[.95,1.2],lip:[.95,1.2],epi:.1,beard:.4,brow:1.05},B:{skin:[`#7a4c31`,`#66402a`,`#8c5a3b`,`#4f3020`,`#a06a47`],hair:[[t,95],[n,5]],hs:[[`crespo`,34],[`raspado`,28],[`trança`,16],[`cacho`,12],[`careca`,10]],eye:[`#241812`,`#33231a`],nose:[1.15,1.45],lip:[1.25,1.55],epi:0,beard:.45,brow:1},A:{skin:[`#d2a077`,`#c48f66`,`#dcb08b`,`#b57f57`],hair:[[t,75],[n,25]],hs:[[`curto`,28],[`topete`,18],[`cacho`,18],[`onda`,14],[`lado`,12],[`raspado`,5],[`careca`,5]],eye:[`#2f2118`,`#3f2c1f`],nose:[1,1.25],lip:[.95,1.15],epi:0,beard:.68,brow:1.25},S:{skin:[`#b47c52`,`#a26c45`,`#c28d63`,`#8a5937`],hair:[[t,95],[n,5]],hs:[[`curto`,28],[`lado`,22],[`topete`,16],[`onda`,18],[`cacho`,8],[`franja`,6]],eye:[`#231812`,`#2f2118`],nose:[1,1.2],lip:[1,1.2],epi:0,beard:.55,brow:1.2},E:{skin:[`#efcfae`,`#e8c29c`,`#f3d8bd`,`#dfb48b`],hair:[[t,90],[n,10]],hs:[[`franja`,26],[`curto`,24],[`espetado`,18],[`lado`,16],[`topete`,10],[`longo`,4],[`raspado`,2]],eye:[`#231812`,`#2f2118`],nose:[.85,1.05],lip:[.85,1.05],epi:1,beard:.12,brow:.9},T:{skin:[`#d3a077`,`#c48e62`,`#ddb08a`,`#b47c52`],hair:[[t,95],[n,5]],hs:[[`curto`,28],[`franja`,20],[`espetado`,20],[`lado`,16],[`topete`,12],[`raspado`,4]],eye:[`#231812`,`#2f2118`],nose:[1,1.25],lip:[1,1.2],epi:.7,beard:.15,brow:.95}};Object.keys(ed);var td=[`#e9e7df`,`#20252a`,`#b43a2b`,`#2f5f8a`,`#d9a93c`,`#38644c`,`#8fb4c4`,`#c96f4a`,`#5b2a34`,`#dfe26a`],nd=(e,t)=>`#`+[1,3,5].map(n=>Math.max(0,Math.min(255,Math.round(parseInt(e.slice(n,n+2),16)*t))).toString(16).padStart(2,`0`)).join(``);function rd(e,t,n={}){let r=new ei(e),i=ed[t]??ed.M,a=r.pick(i.skin),o=r.weighted(i.hair),s=r.weighted(i.hs);n.hair!=null&&(s=i.hs[n.hair%i.hs.length][0]);let c=r.weighted([[0,52],[1,26],[2,14],[3,8]]);n.gear!=null&&(c=n.gear%4);let l=r.chance(i.beard)?r.int(1,3):0;return n.beard!=null&&(l=n.beard%4),{r,P:i,skin:a,hair:o,style:s,gear:c,beard:l,shirt:r.pick(td),gearCol:r.pick([`#f4f3ee`,`#1f2428`,`#b43a2b`,`#2f5f8a`])}}function id(e,t,n){let r=rd(e,t,n);return{skin:r.skin,hair:r.gear===2||r.gear===3?r.gearCol:r.hair,shirt:r.shirt,shorts:r.shirt===`#20252a`?`#e9e7df`:new ei(e+5).pick([`#20252a`,`#f1efe8`,`#2c3f50`]),band:r.gear===1?r.gearCol:null,bald:r.style===`careca`&&r.gear<2}}var ad=new Map;function od(e,t,n,r){let i=`${e}|${t}|${Math.floor(n/4)}|${r?JSON.stringify(r):``}`,a=ad.get(i);if(a)return a;let{r:o,P:s,skin:c,hair:l,style:u,gear:d,beard:f,shirt:p,gearCol:m}=rd(e,t,r),h=n<20&&r?.beard==null?0:f,g=n>34?function(e,t,n){return`#`+[1,3,5].map(r=>Math.round(parseInt(e.slice(r,r+2),16)*(1-n)+parseInt(t.slice(r,r+2),16)*n).toString(16).padStart(2,`0`)).join(``)}(l,`#8d8a86`,Math.min(.6,(n-34)*.08)):l,_=o.range(25,30.5),v=o.range(.66,.92),y=o.range(90,96),b=o.range(57,60.5),x=o.range(11.2,13.4),S=nd(c,.84),C=nd(c,.7),w=4.6*o.range(...s.nose),T=b+o.range(12,15.5),E=o.range(7.5,10.5),D=o.range(...s.lip),O=T+o.range(7.5,9.5),ee=o.pick(s.eye),te=o.chance(s.epi),k=o.range(1.8,3)*s.brow,A=o.range(-1.6,1.8),ne=o.range(4.6,6),j=50-_,M=50+_,N=_*v,re=`M${j} 52C${j} 32 ${50-_*.62} 26 50 26S${M} 32 ${M} 52C${M} 68 ${50+_*.98} 76 ${50+N} 84C${50+N*.6} ${y} 58 ${y+2} 50 ${y+2}S${50-N*.6} ${y} ${50-N} 84C${50-_*.98} 76 ${j} 68 ${j} 52Z`,ie=e=>{let t=50+e*x,r=te?1.9:2.9;return`<path d="M${t-5} ${b+.4}Q${t} ${b-r-.8} ${t+5} ${b-(e>0?.6:-.2)}Q${t} ${b+r} ${t-5} ${b+.4}Z" fill="#fbfaf6"/><circle cx="${t}" cy="${b-.2}" r="${te?2.2:2.6}" fill="${ee}"/><circle cx="${t}" cy="${b-.2}" r="1.15" fill="#0f0c0a"/><path d="M${t-5.4} ${b+.3}Q${t} ${b-r-1.7} ${t+5.4} ${b-.4}" fill="none" stroke="${te?C:`#2a1c15`}" stroke-width="${te?1.5:1.3}" stroke-linecap="round"/>${n>29?`<path d="M${t-4} ${b+5.2}Q${t} ${b+6.6} ${t+4} ${b+5}" fill="none" stroke="${S}" stroke-width=".9"/>`:``}<path d="M${t-6} ${b-7+e*A*.5}Q${t} ${b-10.2} ${t+6} ${b-7-e*A*.5}" fill="none" stroke="${g===du||g===uu?nd(g,.75):g}" stroke-width="${k}" stroke-linecap="round"/>`},P=`M${j-.6} 53C${j-2} 30 ${50-_*.7} 21 50 21S${M+2} 30 ${M+.6} 53`,[F,I]={curto:[``,`${P}L${M-2.5} 44Q${M-7} 37 56 37T${j+7} 39L${j+2.5} 45Z`],lado:[``,`${P}L${M-2.5} 43C${M-9} 38 54 40 41 33C36 38 ${j+5} 40 ${j+2.5} 46Z`],topete:[``,`M${j-.4} 50C${j-1} 34 30 22 42 17C60 10 ${M+1} 20 ${M+.4} 50L${M-2.5} 43Q58 33 44 35T${j+2.5} 44Z`],franja:[``,`${P}L${M-2} 47L${M-6} 42L61 46L55 42L46 47L40 42L${j+5} 46L${j+2} 49Z`],cacho:[``,[...Array(13)].map((e,t)=>{let n=Math.PI*(1.02+t/12*.96),r=o.range(6.5,9);return`M${(50+Math.cos(n)*(_-1)+r).toFixed(1)} ${(47+Math.sin(n)*23).toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 -${(2*r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2*r).toFixed(1)} 0Z`}).join(``)+`M${j+3} 44Q50 14 ${M-3} 44Q50 32 ${j+3} 44Z`],longo:[`M${j-4} 48C${j-5} 24 32 18 50 18S${M+5} 24 ${M+4} 48L${M+3} 88Q${M-5} 95 ${M-9} 86L${j+9} 86Q${j+5} 95 ${j-3} 88Z`,`${P}L${M-1.5} 56C${M-7} 44 56 40 50 31C44 40 ${j+7} 44 ${j+1.5} 56Z`],crespo:[``,`M${j-2.5} 51C${j-6} 28 30 14 50 14S${M+6} 28 ${M+2.5} 51L${M-2.5} 44Q50 31 ${j+2.5} 44Z`],raspado:[``,`M${j+.2} 50C${j} 32 ${50-_*.6} 25 50 25S${M} 32 ${M-.2} 50L${M-3} 42Q50 32 ${j+3} 42Z`],careca:[``,``],coque:[``,``],onda:[``,`M${j-1} 53C${j-4} 34 26 24 38 20C50 13 64 16 70 22C${M+3} 28 ${M+2} 44 ${M+.6} 53L${M-3} 44C64 42 62 34 52 37C42 41 36 35 ${j+3} 46Z`],trança:[`M${j-2} 46L${j-3} 80L${j+4} 80L${M-4} 80L${M+3} 80L${M+2} 46Z`,`${P}L${M-2} 45Q50 30 ${j+2} 45Z`],espetado:[``,`M${j-.4} 51L${j-3} 36L${j+5} 34L${j+5} 22L39 26L44 14L53 23L62 14L64 25L${M-2} 22L${M-2} 35L${M+3} 37L${M+.4} 51L${M-3} 43Q50 34 ${j+3} 43Z`]}[u],ae=u===`raspado`?.72:1,oe=nd(g,1.05),se=h===1?.24:.92,ce=h===3?`M43 ${O+5}Q50 ${O+3.5} 57 ${O+5}L56 ${y+2}Q50 ${y+5} 44 ${y+2}Z`:`M${j+.6} 60C${j+2} 72 ${50-N-.4} 80 ${50-N} 84.5C${50-N*.6} ${y+1} 42 ${y+3} 50 ${y+3}S${50+N*.6} ${y+1} ${50+N} 84.5C${50+N+.4} 80 ${M-2} 72 ${M-.6} 60C${M-3} 70 65 ${O-5} 59 ${O-4.4}Q50 ${O-7} 41 ${O-4.4}C35 ${O-5} ${j+3} 70 ${j+.6} 60Z`,L=d===1?`<path d="M${j-1} 47Q50 36 ${M+1} 47L${M+.8} 40Q50 28.5 ${j-.8} 40Z" fill="${m}"/>`:d===2?`<path d="M${j-2} 46C${j-2} 24 32 17 50 17S${M+2} 24 ${M+2} 46Q50 35 ${j-2} 46Z" fill="${m}"/><path d="M${j-3} 46Q50 33 ${M+3} 46Q${M+6} 51 ${M-2} 50Q50 40 ${j+2} 50Q${j-6} 51 ${j-3} 46Z" fill="${nd(m,.78)}"/>`:d===3?`<path d="M${j-2} 46C${j-2} 24 32 17 50 17S${M+2} 24 ${M+2} 46Q50 38 ${j-2} 46Z" fill="${m}"/><path d="M37 30Q50 25 63 30L61 36Q50 32 39 36Z" fill="${nd(m,.7)}"/>`:``,le=`<svg viewBox="8 6 84 108" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${F?`<path d="${F}" fill="${nd(g,.8)}"/>`:``}<path d="M39 78h22v24h-22z" fill="${S}"/><path d="M12 120C13 105 30 101 39 98Q50 107 61 98C70 101 87 105 88 120Z" fill="${p}"/><path d="M39 98Q50 107 61 98L58.5 96Q50 102 41.5 96Z" fill="${nd(p,.72)}"/><ellipse cx="${j-.5}" cy="${b+3}" rx="${ne*.62}" ry="${ne+1.5}" fill="${S}"/><ellipse cx="${M+.5}" cy="${b+3}" rx="${ne*.62}" ry="${ne+1.5}" fill="${S}"/><path d="${re}" fill="${c}"/><path d="M${50+_*.45} 28C${M-1} 32 ${M} 42 ${M} 52C${M} 68 ${50+_*.98} 76 ${50+N} 84C${50+N*.6} ${y} 58 ${y+2} 50 ${y+2}C66 88 ${50+_*.62} 72 ${50+_*.62} 52Z" fill="${S}" opacity=".45"/>${h?`<path d="${ce}" fill="${oe}" opacity="${se}"/>${h===3?`<path d="M42 ${O-2.2}Q50 ${O-6} 58 ${O-2.2}Q50 ${O-3} 42 ${O-2.2}Z" fill="${oe}" opacity=".9"/>`:``}`:``}${ie(-1)}${ie(1)}<path d="M51 ${b+2}Q52.6 ${T-4} ${50+w} ${T-.6}Q${50+w*.8} ${T+1.8} 50 ${T+1.6}T${50-w} ${T-.6}" fill="none" stroke="${C}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/><path d="M${50-E} ${O}Q47 ${O-2.4*D} 50 ${O-1.2*D}Q53 ${O-2.4*D} ${50+E} ${O}Q50 ${O+4.6*D} ${50-E} ${O}Z" fill="${nd(c,.72)}" style="filter:saturate(1.35)"/><path d="M${50-E} ${O}Q50 ${O+1.7} ${50+E} ${O-o.range(0,.8)}" fill="none" stroke="${nd(c,.45)}" stroke-width="1"/>${n>31?`<path d="M${50-E-3.5} ${T}Q${50-E-5} ${O-2} ${50-E-2.5} ${O+2}M${50+E+3.5} ${T}Q${50+E+5} ${O-2} ${50+E+2.5} ${O+2}" fill="none" stroke="${S}" stroke-width="1.1"/>`:``}${I&&d<2?`<path d="${I}" fill="${g}" opacity="${ae}"/>`:``}${L}</svg>`.replace(/(\d+\.\d)\d+/g,`$1`);return ad.size>1500&&ad.clear(),ad.set(i,le),le}var sd=null,cd=async(e,t,n)=>{let r=await(sd??=new Promise((e,t)=>{let n=indexedDB.open(`qualy`,1);n.onupgradeneeded=()=>{n.result.createObjectStore(`world`),n.result.createObjectStore(`meta`)},n.onsuccess=()=>e(n.result),n.onerror=()=>{sd=null,t(n.error)}}));return new Promise((i,a)=>{let o=r.transaction(e,t),s=n(o);o.oncomplete=()=>i(s?s.result:void 0),o.onerror=()=>a(o.error)})};async function ld(e,t){let n=t.players.find(e=>e.id===t.me),r={n:e,name:`${n.first} ${n.last}`,nat:n.nat,W:t.W,rank:n.pts?n.rank:0,at:Date.now(),face:n.face,look:n.look};await cd([`world`,`meta`],`readwrite`,n=>{n.objectStore(`world`).put(t,e),n.objectStore(`meta`).put(r,e)})}var ud=e=>cd([`world`],`readonly`,t=>t.objectStore(`world`).get(e)),dd=()=>cd([`meta`],`readonly`,e=>e.objectStore(`meta`).getAll()),ef=e=>cd([`world`,`meta`],`readwrite`,t=>{t.objectStore(`world`).delete(e),t.objectStore(`meta`).delete(e)});async function tf(e){let t=JSON.parse(await e.text());if(t?.qualy!==1||!Array.isArray(t.world?.players)||t.world.me<0||!t.world.user)throw Error(`Arquivo de carreira inválido ou de outra versão.`);return t.world}var nf=(e,t)=>{let n=new ei(e.seed),r=t(n);return e.seed=n.s,r},rf=e=>e.players.find(t=>t.id===e.me),af=(e,t)=>(e.ents||=[...cs(e,t)],new Map(e.ents));function of(e,t,n){let r=eu(n,t,e.user);sl(e,`Viagem para ${V(t)}`,-r.travel),sl(e,`Hospedagem em ${V(t)}`,-r.stay),e.played=0,e.lastWeek=[]}function sf(e,t){let n=as(e),r=e=>n.get(e),i=e.live,a=0;for(;i.phase!==`end`&&!i.pending&&a++<20;)es(i,r,t,e.me)}var K={w:null,slot:1,tab:`inicio`,sheet:null,report:null,match:!1,practice:null,toast:``,saveErr:!1};globalThis.__G=K;var cf=new Set,q=()=>cf.forEach(e=>e()),lf=e=>{K.tab=e,K.sheet=null,q(),document.querySelector(`main`)?.scrollTo(0,0)},uf=e=>{K.sheet=e,q()},df=()=>{K.w&&ld(K.slot,K.w).then(()=>{K.saveErr&&(K.saveErr=!1,q())},()=>{K.saveErr=!0,q()})},ep=()=>{df(),q()},tp=0,np=e=>{K.toast=e,q(),clearTimeout(tp),tp=window.setTimeout(()=>{K.toast=``,q()},3800)},J=()=>rf(K.w),Y=e=>`${e<0?`−`:``}US$ ${Math.abs(Math.round(e)).toLocaleString(`pt-BR`)}`,rp=e=>e.toLocaleString(`pt-BR`),ip=[`jan`,`fev`,`mar`,`abr`,`mai`,`jun`,`jul`,`ago`,`set`,`out`,`nov`,`dez`],ap=e=>{let t=function(e){let t=2027+Math.floor(e/52),n=new Date(Date.UTC(t,0,4));return n.setUTCDate(4-(n.getUTCDay()+6)%7+(e%52+52)%52*7),n}(e);return`${t.getUTCDate()} ${ip[t.getUTCMonth()]}`},op=Symbol.for(`pv`),sp=0;function X(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:op,__v:--sp,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),G.vnode&&G.vnode(l),l}var cp=()=>X(`span`,{class:`logo`,role:`img`,"aria-label":`Qualy`,children:[X(`svg`,{viewBox:`0 0 62 74`,"aria-hidden":`true`,children:[X(`path`,{d:`M31 4C15 4 6 13 6 36s9 32 25 32 25-9 25-32S47 4 31 4Zm0 14c8 0 10 5 10 18s-2 18-10 18-10-5-10-18 2-18 10-18Z`,fill:`currentColor`,"fill-rule":`evenodd`}),X(`path`,{d:`M31 61h52v7H31z`,fill:`var(--ball)`})]}),X(`span`,{children:`ualy`})]});function lp({p:e,size:t=40}){let n=K.w,r=e.age??(n&&e.born?ta({born:e.born},n.W):20),i=n&&e.id===n.me&&e.born?n.user.faceOpt:void 0;return X(`span`,{class:`face`,style:`width:${t}px;height:${Math.round(t*1.28)}px`,dangerouslySetInnerHTML:{__html:od(e.face,e.look,r,i)}})}var up=({c:e})=>X(`span`,{class:`nat`,title:H[e]?.name,children:e}),Z=({t:e,a:t,children:n})=>X(`section`,{class:`sec`,children:[X(`header`,{children:[X(`h2`,{children:e}),t]}),n]});function dp({v:e,o:t,on:n,label:r}){return X(`div`,{class:`seg`,role:`group`,"aria-label":r,children:t.map(([t,r])=>X(`button`,{type:`button`,class:t===e?`on`:``,"aria-pressed":t===e,onClick:()=>n(t),children:r}))})}var em=({p:e,full:t})=>X(`button`,{type:`button`,class:`lnk`,onClick:t=>{t.stopPropagation(),uf({k:`player`,id:e.id})},children:t?cn(e):`${e.first[0]}. ${e.last}`}),tm=({a:e,up:t})=>X(`div`,{children:[`Golpes`,`Físico`,`Mental`].map(n=>X(`div`,{style:`margin-bottom:12px`,children:[X(`h3`,{style:`margin-bottom:4px`,children:n}),an.map(([r,i],a)=>i===n&&X(`div`,{class:`at`,children:[X(`span`,{children:r}),X(`i`,{class:t&&t[a]>.3?`up`:``,style:`--v:${e[a]};--u:${t?Math.max(1.2,t[a]):0}`}),X(`b`,{children:Math.round(e[a])})]}))]}))}),nm=e=>e.cat===`GS`?{Melbourne:`Aberto da Austrália`,Paris:`Roland Garros`,Londres:`Wimbledon`,"Nova York":`US Open`}[e.city]:e.cat===`Finals`?`ATP Finals`:e.cat===`NextGen`?`Next Gen Finals`:``;function rm({children:e,onClose:t,modal:n}){return X(`div`,{class:`ov`,onClick:e=>e.target===e.currentTarget&&t(),onKeyDown:e=>e.key===`Escape`&&t(),children:X(`div`,{class:n?`md`:`sh`,role:`dialog`,"aria-modal":`true`,tabIndex:-1,ref:e=>e?.focus({preventScroll:!0}),children:[!n&&X(`button`,{type:`button`,class:`btn o s x`,onClick:t,children:`Fechar`}),e]})})}var im=()=>X(`svg`,{class:`ct`,viewBox:`0 0 600 420`,preserveAspectRatio:`xMidYMax slice`,"aria-hidden":`true`,children:X(`g`,{fill:`none`,stroke:`#f3e6d8`,"stroke-width":`7`,opacity:`.5`,children:X(`path`,{d:`M-40 372H640M90 372V200M510 372V200M87 200H513M300 372v-14`})})});function am({onNew:e}){let[t,n]=R(null),[r,i]=R(``),[a,o]=R(0),s=()=>dd().then(n,()=>{n([]),i(`Este navegador bloqueou o armazenamento: a carreira não será salva ao fechar.`)});nt(()=>{s()},[]);let c=async e=>{try{let t=await ud(e);t&&(K.w=t,K.slot=e,K.tab=t.live?`torneio`:`inicio`,q())}catch{i(`Não foi possível abrir esta carreira.`)}},l=async(e,t)=>{let n=e.target.files?.[0];if(n)try{K.w=await tf(n),K.slot=t,K.tab=`inicio`,df(),q()}catch(e){i(e instanceof SyntaxError?`O arquivo não é uma carreira do Qualy.`:e.message)}};return X(`div`,{class:`title`,children:[X(`div`,{class:`L`,children:[X(im,{}),X(cp,{}),X(`p`,{children:`Todo mundo começa no quali. Saia do primeiro M15 e chegue a número 1 do mundo.`})]}),X(`div`,{class:`R`,children:[X(`h2`,{children:`Carreiras`}),t&&[1,2,3].map(n=>{let r=t.find(e=>e.n===n);return X(`div`,{class:`slot`,children:[r?X(lp,{p:{face:r.face,look:r.look,age:20},size:48}):X(`span`,{class:`d mut`,style:`font-size:44px`,children:n}),X(`div`,{children:r?X(y,{children:[X(`h3`,{children:r.name}),X(`p`,{class:`sm mut`,children:[r.rank?`Nº ${r.rank} do mundo`:`Sem ranking`,`, `,ap(r.W),` de `,2027+Math.floor(r.W/52)]})]}):X(`p`,{class:`mut`,children:`Vaga livre`})}),X(`div`,{class:`row g8`,children:r?X(y,{children:[X(`button`,{class:`btn`,onClick:()=>c(n),children:`Continuar`}),a===n?X(`button`,{class:`btn o s bad`,onClick:async()=>{await ef(n),o(0),s()},children:`Apagar mesmo`}):X(`button`,{class:`btn o s`,onClick:()=>o(n),children:`Apagar`})]}):X(y,{children:[X(`button`,{class:`btn y`,onClick:()=>e(n),children:`Nova carreira`}),X(`label`,{class:`btn o s`,children:[`Importar`,X(`input`,{type:`file`,accept:`.json,application/json`,hidden:!0,onChange:e=>l(e,n)})]})]})})]},n)}),r&&X(`p`,{class:`note b`,role:`alert`,children:r})]})]})}var om=e=>Math.floor(Math.random()*e),sm=e=>e[om(e.length)],cm=[[`A`,`Dita o ponto com o forehand. Rende em todos os pisos.`],[`D`,`Corre tudo e faz o outro errar. Forte no saibro.`],[`S`,`Vive do saque. Forte na grama e no indoor.`],[`T`,`Sem ponto fraco e com boa mão. O mais versátil.`],[`V`,`Saque e rede. Raro, perigoso na grama.`]];function lm({slot:e,back:t}){let[n,r]=R(()=>({first:``,last:``,nat:`BRA`,hand:`D`,bh:2,h:185,style:`A`,look:`M`,face:om(2**30),faceOpt:{},extra:Array(14).fill(0),talent:`promessa`})),[i,a]=R(-1),o=e=>r({...n,...e}),s=24-n.extra.reduce((e,t)=>e+t,0),c=ti[H[n.nat].pool],l=e=>{let t=H[e].look,n=Math.random()*t.reduce((e,t)=>e+t[1],0);for(let[e,r]of t)if((n-=r)<=0)return e;return t[0][0]};return i>=0?X(`div`,{class:`mk`,children:X(`div`,{class:`in`,style:`min-height:100%;align-content:center`,children:[X(`h1`,{children:`Temporada 2026`}),X(`p`,{children:`2.200 jogadores disputam 953 torneios antes da sua estreia, para formar o ranking.`}),X(`div`,{style:`border:2px solid;height:22px`,children:X(`div`,{style:`height:100%;background:var(--ink);width:${i*100}%`})})]})}):X(`div`,{class:`mk`,children:X(`div`,{class:`in`,children:[X(`div`,{class:`row sb`,children:[X(`h1`,{children:`Seu jogador`}),X(`button`,{class:`btn o s`,onClick:t,children:`Voltar`})]}),X(`div`,{class:`cols`,style:`grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr))`,children:[X(`div`,{class:`stk`,children:[X(`div`,{class:`row`,style:`align-items:flex-end;gap:18px`,children:[X(`span`,{class:`face`,style:`width:168px;height:214px`,dangerouslySetInnerHTML:{__html:od(n.face,n.look,18,n.faceOpt)}}),X(`div`,{class:`stk t`,children:[X(`button`,{class:`btn o s`,onClick:()=>o({face:om(2**30),look:l(n.nat),faceOpt:{}}),children:`Outro rosto`}),X(`button`,{class:`btn o s`,onClick:()=>o({faceOpt:{...n.faceOpt,hair:(n.faceOpt.hair??om(8))+1}}),children:`Cabelo`}),X(`button`,{class:`btn o s`,onClick:()=>o({faceOpt:{...n.faceOpt,beard:((n.faceOpt.beard??0)+1)%4}}),children:`Barba`}),X(`button`,{class:`btn o s`,onClick:()=>o({faceOpt:{...n.faceOpt,gear:((n.faceOpt.gear??0)+1)%4}}),children:`Faixa ou boné`})]})]}),X(`div`,{class:`cols e`,style:`gap:14px;grid-template-columns:1fr 1fr`,children:[X(`label`,{class:`f`,children:[`Nome`,X(`input`,{type:`text`,maxLength:16,value:n.first,placeholder:c[0][3],onInput:e=>o({first:e.currentTarget.value})})]}),X(`label`,{class:`f`,children:[`Sobrenome`,X(`input`,{type:`text`,maxLength:20,value:n.last,placeholder:c[1][3],onInput:e=>o({last:e.currentTarget.value})})]})]}),X(`label`,{class:`f`,children:[`Nacionalidade`,X(`select`,{value:n.nat,onChange:e=>o({nat:e.currentTarget.value,look:l(e.currentTarget.value),face:om(2**30),faceOpt:{}}),children:dr().map(e=>X(`option`,{value:e.code,children:e.name}))})]}),X(`label`,{class:`f`,children:[`Altura: `,(n.h/100).toFixed(2).replace(`.`,`,`),` m`,X(`input`,{type:`range`,min:170,max:206,value:n.h,onInput:e=>o({h:+e.currentTarget.value})}),X(`span`,{class:`mut`,children:`Mais alto saca melhor. Mais baixo corre melhor.`})]}),X(`div`,{class:`row wrap`,children:[X(dp,{label:`Mão`,v:n.hand,o:[[`D`,`Destro`],[`C`,`Canhoto`]],on:e=>o({hand:e})}),X(dp,{label:`Backhand`,v:String(n.bh),o:[[`2`,`Backhand 2 mãos`],[`1`,`1 mão`]],on:e=>o({bh:+e})})]})]}),X(`div`,{class:`stk`,children:[X(`div`,{children:[X(`h2`,{style:`margin-bottom:10px`,children:`Estilo de jogo`}),X(`div`,{class:`pick`,style:`grid-template-columns:1fr`,children:cm.map(([e,t])=>X(`button`,{"aria-pressed":n.style===e,class:n.style===e?`on`:``,onClick:()=>o({style:e}),children:[X(`b`,{children:rn[e]}),X(`span`,{class:`mut sm`,children:t})]}))})]}),X(`div`,{children:[X(`h2`,{style:`margin-bottom:10px`,children:`Talento`}),X(dp,{label:`Talento`,v:n.talent,o:[[`normal`,`Operário`],[`promessa`,`Promessa`],[`fenomeno`,`Fenômeno`]],on:e=>o({talent:e})}),X(`p`,{class:`sm mut`,style:`margin-top:8px`,children:{normal:`Teto perto do top 50. Passar disso é façanha.`,promessa:`Com boas escolhas, briga pelo top 10.`,fenomeno:`Tem teto de número 1.`}[n.talent]})]}),X(`div`,{class:`sec`,children:[X(`header`,{children:[X(`h2`,{children:`Pontos de base`}),X(`b`,{children:[s,` livres`]})]}),an.map(([e],t)=>X(`div`,{class:`row sb`,style:`border-bottom:1px solid var(--rule);padding:2px 0`,children:[X(`span`,{children:e}),X(`div`,{class:`row g8`,children:[X(`button`,{class:`btn o s`,style:`width:40px;padding:0`,"aria-label":`Menos ${e}`,disabled:!n.extra[t],onClick:()=>{let e=[...n.extra];e[t]-=2,o({extra:e})},children:`−`}),X(`b`,{class:`d`,style:`font-size:22px;width:30px;text-align:center`,children:[`+`,n.extra[t]]}),X(`button`,{class:`btn o s`,style:`width:40px;padding:0`,"aria-label":`Mais ${e}`,disabled:s<2||n.extra[t]>=8,onClick:()=>{let e=[...n.extra];e[t]+=2,o({extra:e})},children:`+`})]})]}))]})]})]}),X(`button`,{class:`btn y`,style:`min-height:56px;font-size:18px`,onClick:()=>{let t={...n,first:n.first.trim()||sm(c[0]),last:n.last.trim()||sm(c[1])},r=function(e){let t=new ei(e),n=function(e,t){let n=[],r=new Set,i=new Map;ni.forEach((e,t)=>i.set(t<51?t+1:66+Math.round((t-51)*6.5),e));for(let a=1;a<=ri;a++){let o=i.get(a),s;if(o){let[n,r,i,c,l,u,d,f]=o,p=n.lastIndexOf(` `)>0&&n.split(` `).length>2?n.indexOf(` `):n.lastIndexOf(` `),m=ai(a);s=ea(a,a,+i,m,Math.min(97,m+ +d),e,t,{nat:r,h:+c,style:l,fav:u,hand:f[0],bh:+f[1],first:n.slice(0,p),last:n.slice(p+1)}),s.born=+(2027-i+t.range(.02,.98)).toFixed(2)}else{let n=Math.round(U(t.norm(a<150?26.5:a<600?25:23,a<600?3.8:3.6),a<300?19:17,37)),i=ai(a)+t.norm(0,1.2);for(s=ea(a,a,n,i,U(i+Math.max(0,24-n)*t.range(.3,2.6),20,95),e,t);r.has(s.first+s.last);){let[e,n]=ti[H[s.nat].pool];s.first=t.pick(e),s.last=t.pick(n),t.chance(.2)&&(s.last+=` `+t.pick(n))}}r.add(s.first+s.last),n.push(s)}return n}(0,t),r=[[1,10300],[2,8e3],[5,4300],[10,3200],[20,2350],[50,1050],[100,610],[200,300],[300,185],[500,85],[800,32],[1200,9],[1700,1]];for(let e of n){let t=0;for(let n=1;n<r.length;n++)if(e.rank<=r[n][0]){let i=(Math.log(e.rank)-Math.log(r[n-1][0]))/(Math.log(r[n][0])-Math.log(r[n-1][0]));t=r[n-1][1]*(r[n][1]/r[n-1][1])**i;break}let n=Math.min(17,Math.max(1,Math.floor(t/2)));for(let r=0;r<n&&t>=1;r++)e.res.push([-52-Math.floor(r*52/n),0,Math.round(t/n),5,2025,0]);e.high=e.rank}return{v:1,seed:t.s,W:-52,nextId:ri+1,players:oa(n,-52),me:-1,cuts:{},champs:{},names:{},no1:[],lastWeek:[],user:null,live:null,ents:null,played:0,lastLive:null}}(om(2**31)),i=0,o=()=>{for(let e=0;e<2&&i<52;e++,i++)nc(r);a(i/52),i<52?setTimeout(o,0):(function(e,t){let n=new ei(e.seed^0x5bd1e995),r=t.talent===`fenomeno`?95:t.talent===`promessa`?85:80,i=e.players[e.players.length-1];e.players.splice(e.players.indexOf(i),1);let a=ea(e.nextId++,e.players.length+1,18,38,r,e.W,n,{nat:t.nat,first:t.first,last:t.last,hand:t.hand,bh:t.bh,h:t.h,style:t.style,look:t.look,face:t.face});a.born=+(2027+e.W/52-18.05).toFixed(2),t.extra.forEach((e,t)=>{a.a[t]=U(a.a[t]+e,10,70)}),a.rank=a.prev=e.players.length+1,a.high=9999,a.peak=26,a.form=0,a.fat=5,e.players.push(a),e.me=a.id;let o=il(1,`coach`,24,n,t.nat);o.wage=180,o.style=t.style,o.skills=[`formador`],e.user={money:12e3,loan:0,grants:0,earned:0,staff:{coach:o},market:[],marketW:0,focus:[`fundo`,`saque`],load:2,plan:{},idle:`train`,sponsor:null,offers:[],tiers:[],tx:[{W:e.W,what:`Economias da família`,v:12e3}],log:[],news:[],hist:[],diff:`pro`,mode:`play`,faceOpt:t.faceOpt,lastSurf:`H`,tut:!1,injName:``},al(e,n),e.seed=n.s,ol(e,`${o.first} ${o.last} topou te treinar por US$ ${o.wage} por semana. O circuito começa nos M15.`,`info`)}(r,t),K.w=r,K.slot=e,K.tab=`inicio`,df(),q())};a(0),setTimeout(o,30)},children:`Começar carreira`})]})})}var Q={L:11.885,W:4.115,D:5.485,S:6.4,NET:.914,POST:1.07},um=.5,dm=e=>Q.NET+(Q.POST-Q.NET)*Math.min(1,Math.abs(e)/5.03),eh={H:{e:.69,fr:.72,kick:.12,skid:.05,bad:.012,acc:8.4,dec:14,vmax:1},C:{e:.73,fr:.57,kick:.17,skid:0,bad:.025,acc:8.8,dec:8,vmax:.98},G:{e:.57,fr:.78,kick:.04,skid:.13,bad:.055,acc:7.4,dec:8.5,vmax:.97},I:{e:.65,fr:.74,kick:.09,skid:.07,bad:.006,acc:8.4,dec:14,vmax:1}},th=e=>9.81+e*(e>0?7.5:4.5);function nh(e,t){let n=Math.exp(-.5*t),r=(1-n)/um,i=th(e.spin);e.x+=e.vx*r+.5*e.cx*t*t,e.y+=e.vy*r,e.z+=e.vz*t-.5*i*t*t,e.vx=e.vx*n+e.cx*t,e.vy*=n,e.vz-=i*t}function rh(e,t,n,r){e.z=.001;let i=Math.max(0,e.spin),a=Math.max(0,-e.spin),o=()=>1+(r()+r()-1)*t.bad;e.vz=-e.vz*t.e*(1+t.kick*i)*(1-.3*a)*o();let s=Math.min(.94,(t.fr+n*.25)*(1+.1*i)+t.skid*a)*o();e.vx=e.vx*s+(r()-.5)*t.bad*6,e.vy*=s,e.spin*=.35,e.cx*=.4}function ih(e,t,n,r,i,a,o=0){let s=th(i),c=null;for(let i=0;i<40;i++){let i=t-e.x,l=n-e.y,u=Math.hypot(i,l),d=1-um*u/r;d<.12&&(r=um*u/.86,d=.14);let f=-Math.log(d)/um,p=i-.5*o*f*f;u=Math.hypot(p,l);let m=(1-Math.exp(-.5*f))/um,h=(.5*s*f*f-e.z)/f;if(c={vx:p/m,vy:l/m,vz:h,T:f,v:r},e.y*n>=0)return c;let g=e.y/(e.y-n),_=-Math.log(1-g*(1-Math.exp(-.5*f)))/um;if(e.z+h*_-.5*s*_*_-dm(e.x+p*g)>=a)return c;r*=.965}return c}var ah={ini:{name:`Iniciante`,time:.72,ai:1.4,help:.18,react:.12},pro:{name:`Profissional`,time:.82,ai:1.18,help:.12,react:.06},elite:{name:`Elite`,time:1,ai:1,help:0,react:0}},oh={top:{v0:20,v1:36,spin:.8,clear:.55,depth:9.3,risk:.92},flat:{v0:23,v1:43,spin:.2,clear:.25,depth:9.2,risk:1.2},slice:{v0:15,v1:25,spin:-.75,clear:.25,depth:9.2,risk:.85},lob:{v0:12.5,v1:14.5,spin:.25,clear:2.4,depth:9.9,risk:1},drop:{v0:10.5,v1:12.5,spin:-.7,clear:.22,depth:2.7,risk:1.1}},sh=()=>({aces:0,df:0,win:0,ue:0,first:0,firstIn:0,top:0}),ch=.45,lh=1/120,uh=class{surf;speed;rng;diff;ball={x:0,y:0,z:1,vx:0,vy:0,vz:0,spin:0,cx:0};act;phase=`pre`;t=0;server=0;court=0;second=!1;meter=0;last=0;bounces=0;shots=0;ballOn=!1;lastQ=1;lastForced=0;lastV=0;events=[];stats=[sh(),sh()];winner=-1;ph;rallies=[];marks=[];input={mx:0,my:0,shot:null,held:!1};latch=!1;acc=0;aiShot=null;serveKind=`flat`;constructor(e,t,n,r,i,a,o=`pro`,s=[null,null]){this.surf=n,this.speed=r,this.rng=i,this.diff=o,this.ph=eh[n];let c=(oi(e)+oi(t))/2,l=(e,t,r,i)=>{let a=e.form*.8+(e.aff[tn.indexOf(n)]-65)*.13;return{p:e,a:e.a.map((e,t)=>U((c+(e+a+(i?.[t]??0)-c)*ch)/100,.05,1)),f:t,human:r,x:0,y:-t*12.5,vx:0,vy:0,prep:0,armed:null,aimX:0,aimY:0,swing:null,run:0,fat:e.fat,target:null,react:0,atNet:!1,side:1,settled:0,g:null,gT:-1,gAt:0}};this.act=[l(e,1,a[0],s[0]),l(t,-1,a[1],s[1])]}reset(e,t,n=!1){this.server=e,this.court=t,this.second=n,this.phase=`pre`,this.t=0,this.meter=0,this.bounces=0,this.shots=0,this.winner=-1,this.ballOn=!1,this.aiShot=null;for(let e of[0,1]){let t=this.act[e],[r,i]=this.home(e);n||(t.x=r,t.y=i),t.vx=t.vy=0,t.armed=null,t.prep=0,t.target=null,t.atNet=!1,t.settled=0,t.gT=-1,t.swing=null,t.aimX=t.aimY=0}}home(e){let t=this.act[e],n=this.court===0?1:-1;return e===this.server?[t.f*n*1,-t.f*(Q.L+.15)]:[-this.act[this.server].f*n*3.35,-t.f*(Q.L+(this.surf===`C`?2.1:this.surf===`G`?.7:1.2)-(this.second?.7:0))]}update(e){this.acc+=Math.min(e,.05)*ah[this.diff].time;let t=0;for(;this.acc>=lh&&t++<12;)this.tick(lh),this.acc-=lh}tick(e){this.t+=e;for(let t of this.act)t.swing&&(t.swing.t+=e,t.swing.t>t.swing.dur&&(t.swing=null));let t=this.act[this.server];if(this.phase===`pre`)this.idle(e),t.human?this.t>.35&&this.input.shot&&this.input.held&&(this.phase=`toss`,this.t=0,this.serveKind=this.input.shot):this.t>(this.second?1.1:1.5)&&(this.phase=`toss`,this.t=0);else if(this.phase===`toss`)this.idle(e),this.meter=this.t/.95,t.human?(t.aimX=this.input.mx,t.aimY=this.input.my,(!this.input.held&&this.meter>.15||this.meter>1.12)&&this.serve()):this.meter>=.78&&this.serve();else{this.ballOn&&this.fly(e);for(let t of[0,1])this.move(t,e)}}idle(e){for(let t of[0,1]){let n=this.act[t];if(n.human&&t!==this.server)this.drive(n,this.input.mx,this.input.my,e,.7);else{let[r,i]=this.home(t);this.goTo(n,r,i,e,.8)}n.y=n.f>0?Math.min(n.y,t===this.server?-Q.L:-Q.S):Math.max(n.y,t===this.server?Q.L:Q.S)}}serve(){let e=this.server,t=this.act[e],n=this.court===0?1:-1,r=this.rng,i=t.human?this.serveKind:this.second?r.chance(.7)?`top`:`slice`:r.chance(.68)?`flat`:r.chance(.5)?`slice`:`top`;(i===`lob`||i===`drop`)&&(i=`top`);let a=t.human?U(1-Math.max(0,Math.abs(this.meter-.78)-.035)/.3,0,1):1,o=t.p.h/100*1.5,s=t.a[z.SP],c=t.a[z.SA],l=-t.f*n,u;if(t.human){let e=U(t.aimX,-1,1);u=e===0?.55:e*l>0?W(.55,.9,Math.abs(e)):W(.55,.12,Math.abs(e))}else u=this.second?r.range(.3,.75):r.chance(.5)?r.range(.08,.2):r.range(.8,.92);let d=i===`flat`?{v:W(38,63,s),sp:.08,cl:.06,cx:0,d:5.7,m:1}:i===`slice`?{v:W(32,51,s),sp:.3,cl:.13,cx:-t.f*(t.p.hand===`D`?1:-1)*5,d:5.4,m:.82}:{v:W(29,46,s),sp:.85,cl:.32,cx:t.f*(t.p.hand===`D`?1:-1)*2,d:5.35,m:.66},f=this.second&&!t.human?.9:1,p=this.ball;Object.assign(p,{x:t.x+t.f*.25,y:t.y+t.f*.35,z:o,spin:d.sp,cx:d.cx});let m=ih(p,l*u*Q.W,t.f*d.d,d.v*f*(.82+.18*a),d.sp,d.cl,d.cx),h=(.0105+.02*(1-c))*d.m*(this.second&&!t.human?.72:1)*(1+1.6*(1-a))*(1+Math.max(0,t.fat-45)*.006)*(t.human?1-ah[this.diff].help:1);this.launch(m,h,h*.95),this.last=e,this.shots=1,this.bounces=0,this.phase=`live`,this.t=0;let g=this.stats[e];this.second||g.first++,this.lastV=Math.hypot(p.vx,p.vy,p.vz),g.top=Math.max(g.top,this.lastV*3.6),t.swing={t:0,dur:.7,kind:`serve`,z:o,side:1},this.lastForced=0,this.aim(1-e),this.events.push({k:`hit`,v:this.lastV,who:e,shot:`serve`,q:a})}launch(e,t,n){let r=this.ball,i=this.rng,a=i.norm(0,t),o=Math.cos(a),s=Math.sin(a),c=Math.hypot(e.vx,e.vy);r.vx=e.vx*o-e.vy*s,r.vy=e.vx*s+e.vy*o,r.vz=e.vz+i.norm(0,n)*c,this.ballOn=!0}aim(e){let t=this.act[e],n=this.act[1-e];t.target=null,t.armed=t.human?t.armed:null,t.settled=0,t.human||(t.prep=0),t.react=(this.shots===1?.13:.16)+.14*(1-(this.shots===1?t.a[z.RT]:t.a[z.TAC]))+(t.human?0:ah[this.diff].react),this.aiShot=null,n.target=null,n.armed=null,n.prep=0}fly(e){let t=this.ball,n=t.y,r=t.x,i=t.z;if(nh(t,e),n*t.y<0){let e=n/(n-t.y),a=W(r,t.x,e);W(i,t.z,e)<dm(a)&&Math.abs(a)<5.1&&(t.y=Math.sign(n)*.12,t.vy*=-.12,t.vx*=.2,t.vz=Math.min(t.vz,0)*.3,t.spin=0,this.events.push({k:`net`}),this.phase===`live`&&(this.shots===1?this.fault():this.end(1-this.last,`erro`)))}if(t.z<=0&&t.vz<0){let e=this.phase===`live`,n=!0;if(e&&(this.bounces++,this.bounces===1)){let e=this.act[this.last].f,r=t.y*e,i=.035;if(this.shots===1){let a=this.court===0?1:-1,o=-e*a;n=r>0&&r<=Q.S+i&&t.x*o>=-.035&&t.x*o<=Q.W+i}else n=r>0&&r<=Q.L+i&&Math.abs(t.x)<=Q.W+i;this.marks.push({x:t.x,y:t.y}),this.marks.length>70&&this.marks.shift(),n&&this.shots===1&&(this.second||this.stats[this.server].firstIn++)}this.events.push({k:`bounce`,x:t.x,y:t.y,in:n}),rh(t,this.ph,this.speed,()=>this.rng.next()),e&&(n?this.bounces===2&&this.end(this.last,this.shots===1?`ace`:`winner`):this.shots===1?this.fault():this.end(1-this.last,`erro`))}(Math.abs(t.y)>19||Math.abs(t.x)>11)&&(t.vx*=-.2,t.vy*=-.2,t.x=U(t.x,-11,11),t.y=U(t.y,-19,19),this.phase===`live`&&this.end(this.bounces?this.last:1-this.last,this.bounces?this.shots===1?`ace`:`winner`:`erro`))}fault(){this.second?(this.stats[this.server].df++,this.events.push({k:`fault`,double:!0}),this.end(1-this.server,`dupla`)):(this.events.push({k:`fault`,double:!1}),this.phase=`dead`,this.t=0,this.winner=-1)}end(e,t){this.phase===`live`&&(this.phase=`dead`,this.t=0,this.winner=e,t===`erro`&&this.lastForced>.42&&(t=`forçado`),t===`ace`?this.stats[e].aces++:t===`winner`?this.stats[e].win++:t===`erro`&&this.stats[1-e].ue++,this.rallies.push(this.shots),this.events.push({k:`point`,w:e,why:t}))}vmax(e){return(4.5+2.3*e.a[z.SPD])*this.ph.vmax*(1-Math.max(0,e.fat-50)*.003)}drive(e,t,n,r,i=1){let a=Math.hypot(t,n),o=this.vmax(e)*i;a>1&&(t/=a,n/=a);let s=t*o,c=n*o,l=s-e.vx,u=c-e.vy,d=Math.hypot(l,u),f=(s*e.vx+c*e.vy<0||Math.hypot(s,c)<Math.hypot(e.vx,e.vy)-.1?this.ph.dec:this.ph.acc)*(.85+.25*e.a[z.SPD]),p=d>0?Math.min(1,f*r/d):0;e.vx+=l*p,e.vy+=u*p,e.x=U(e.x+e.vx*r,-8.2,8.2),e.y+=e.vy*r;let m=U(e.y*-e.f,1.1,16.4);e.y=-e.f*m,e.run+=Math.hypot(e.vx,e.vy)*r}goTo(e,t,n,r,i=1){let a=t-e.x,o=n-e.y,s=Math.hypot(a,o),c=this.vmax(e)*i,l=Math.sqrt(2*this.ph.dec*.8*s);if(s<.04){this.drive(e,0,0,r);return}let u=Math.min(1,l/c);this.drive(e,a/s*u,o/s*u,r,i)}intercept(e){let t=this.act[e];return t.gT===this.shots*10+this.bounces&&this.t-t.gAt<.06?t.g:(t.gT=this.shots*10+this.bounces,t.gAt=this.t,t.g=this.seek(e))}seek(e){let t=this.act[e],n={...this.ball},r=this.bounces,i=null,a=1e9,o=t.f*(t.p.hand===`D`?1:-1),s=this.vmax(t),c=Math.abs(t.y)<6.5,l=!0;for(let e=0;e<3.2;e+=.02){if(nh(n,.02),n.z<=0&&n.vz<0){if(++r===1&&(l=Math.abs(n.x)<Q.W+.12&&Math.abs(n.y)<Q.L+.15),r>=2)break;rh(n,{...this.ph,bad:0},this.speed,()=>.5)}let u=n.y*-t.f;if(u<.6||u>17.8||n.z>2.75||r===0&&(this.shots===1||!c&&(n.z<2.1||u>7.5)))continue;let d=Math.abs(n.x-t.x)>.5?Math.sign(n.x-t.x):o,f=n.x-d*.85,p=n.y-t.f*.45,m=Math.hypot(f-t.x,p-t.y),h=s*Math.max(0,e-.13),g=Math.max(0,m-h),_=r===0&&n.z>1.9,v=g*4+Math.abs(n.z-(_?2.4:1.05))*(_?.4:1.1)+e*(.5+(c?.8:0))+Math.max(0,u-13.5)*.12;v<a&&(a=v,i={x:f,y:p,t:e,z:n.z,bx:n.x,late:g})}return i&&!l&&this.bounces===0&&!c&&(i.out=!0),i}move(e,t){let n=this.act[e],r=this.phase===`live`&&this.last!==e,i=this.input;if(n.react>0&&(n.react-=t),n.human){if(i.held||(this.latch=!1),i.shot&&!n.armed&&r&&!this.latch&&(n.armed=i.shot,n.prep=0),n.armed&&(n.prep+=t,i.held||n.prep<.12)&&(n.aimX=i.mx,n.aimY=i.my),n.armed&&r){let r=this.intercept(e);if(r){let e=Math.hypot(r.x-n.x,r.y-n.y);this.goTo(n,r.x,r.y,t,e<2.2?.92:.7)}else this.drive(n,0,0,t)}else this.drive(n,i.mx,i.my,t)}else if(r){if(n.react>0)this.drive(n,0,0,t);else{let r=this.intercept(e);r&&!r.out?(n.target=r,this.goTo(n,r.x,r.y,t),Math.hypot(r.x-n.x,r.y-n.y)<.7&&(n.settled+=t),n.armed||=`top`,n.prep=n.settled+.12):(r?.out&&(n.armed=null),this.drive(n,0,0,t))}}else{let r=this.act[1-e],i=n.p.style===`D`?1.9:this.surf===`C`?1.6:.9,a=n.atNet?this.ball.x*.3:U(-(r.target?.x??this.ball.x)*.14,-1,1),o=-n.f*(n.atNet?2.7:Q.L+i);this.goTo(n,a,o,t,.86)}r&&this.ballOn&&this.tryHit(e,n)}tryHit(e,t){let n=this.ball,r=t.y+t.f*.45,i=(n.y-r)*-t.f;if(i<0||i>.75||!t.armed||t.react>0||this.shots===1&&this.bounces===0)return;let a=n.x-t.x,o=1.55+(t.p.h-185)*.006;Math.abs(a)>o||n.z>2.9+(t.p.h-185)*.01||this.hit(e,t,a,o)}hit(e,t,n,r){let i=this.ball,a=this.rng,o=t.f*(t.p.hand===`D`?1:-1),s=Math.abs(n)<.3||Math.sign(n)===o,c=this.bounces===0,l=c&&i.z>1.85,u=Math.abs(n),d=Math.hypot(i.vx,i.vy),f=t.a,p=Math.hypot(t.vx,t.vy)/this.vmax(t),m=t.p.bh===1&&!s?.55:.34,h=Math.max(0,(.5-u)/.5)*.3+U((u-1.05)/(r-1.05),0,1)*.5+(l?0:Math.max(0,i.z-1.4)*m)+Math.max(0,.4-i.z)*.7+p*.26*(1.25-f[z.SPD]*.5)+(1-U(t.prep/.42,0,1))*.34;h+=Math.max(0,(d-13)/20)*(this.shots===1?2.2-f[z.RT]:1-f[z.FOC]*.72)*.95;let g=U(1-h+(t.human?ah[this.diff].help:0),.06,1),_,v,y,b,x=l?(f[z.VO]+f[z.SP])/2:c?f[z.VO]:s?f[z.FH]:f[z.BH];if(t.human){_=t.armed;let e=oh[_];b=U(t.prep/.95,.15,1),v=U(t.aimX,-1,1)*(_===`drop`?3.1:3.45),y=e.depth+(_===`drop`||_===`lob`?0:t.aimY>.3?.9*t.aimY:t.aimY<-.3?2.6*t.aimY:0)}else({kind:_,tx:v,ty:y,pow:b}=this.decide(e,t,g,s,c,l));let S=oh[_],C=_===`slice`?f[z.SL]*.65+x*.35:_===`drop`||_===`lob`?f[z.TO]*.7+x*.3:x,w=C*.62+f[z.STR]*.16+.12,T=W(S.v0,S.v1,U(w*(.5+.5*b)*(.62+.38*g),0,1)),E=S.spin,D=S.clear*(c?.4:1);l?(T=W(30,48,C),E=.1,D=.15,y=8):c&&_!==`drop`&&_!==`lob`&&(T=W(17,27,C*(.6+.4*b)),E=-.25,y=Math.min(y,8.6)),this.act[1-e];let O=Math.max(0,t.fat-45)*.007,ee=_===`top`||_===`flat`?Math.max(0,b-.55)*.75:0,te=(.0135+.034*(1-C)**1.15)*S.risk*(1+4.4*(1-g)**1.5+ee+O+Math.max(0,this.shots-9)*.05)*(l?.7:1)*(t.human?1-ah[this.diff].help*1.5:ah[this.diff].ai)*(1.12-.2*f[z.FOC]);Object.assign(i,{spin:E,cx:0});let k=Math.max(.12,i.z);i.z=k;let A=ih(i,v,t.f*y,T,E,D*(.75+.35*g));this.launch(A,te,te*.82),t.human&&(this.latch=!0),this.last=e,this.shots++,this.bounces=0,this.lastQ=g,this.lastForced=1-g,this.lastV=Math.hypot(i.vx,i.vy,i.vz),t.swing={t:0,dur:.55,kind:l?`smash`:c?`vol`:s?`fh`:`bh`,z:k,side:Math.sign(n)||o},t.side=Math.sign(n)||1,t.atNet=!t.human&&(c||Math.abs(t.y)<8.6&&_!==`lob`&&g>.5&&(t.p.style===`V`||a.chance(.25+f[z.VO]*.5))||t.p.style===`V`&&g>.75&&a.chance(this.surf===`G`?.35:.12)),t.fat=Math.min(100,t.fat+.055*(1.45-f[z.STA])*(this.surf===`C`?1.15:1)),this.events.push({k:`hit`,v:this.lastV,who:e,shot:_,q:g}),this.aim(1-e)}decide(e,t,n,r,i,a){let o=this.rng,s=this.act[1-e],c=t.p.style,l=t.a[z.TAC],u=s.x>0?-1:1,d=Math.abs(s.y)<6,f=Math.abs(t.y),p=o.chance(.45+.5*l)&&Math.abs(s.x)>.7?u:o.chance(.62)?-Math.sign(this.ball.x||1):Math.sign(this.ball.x||1),m=(c===`A`?.68:c===`S`?.66:c===`V`?.6:c===`T`?.54:.36)+(n-.72)*.9+(f<10.5?.2:0)+(r?.06:-.06)+o.norm(0,.12);m=U(m,0,1);let h=`top`,g=W(1.7,3.35,m),_=W(8.7,9.6,m);return a?{kind:`flat`,tx:p*2.6,ty:8,pow:1}:i?this.ball.z>.6&&o.chance(.12+t.a[z.TO]*.18)?{kind:`drop`,tx:p*2.6,ty:2.6,pow:.4}:{kind:`flat`,tx:p*W(1.8,3.2,m),ty:8.2,pow:.7}:d?o.chance(n<.5?.5:.22)?{kind:`lob`,tx:p*1.5,ty:9.7,pow:.5}:(h=o.chance(.5)?`flat`:`top`,g=3.3,_=7.6,{kind:h,tx:p*g,ty:_,pow:.85}):n<.4?(h=o.chance(.6)?`slice`:o.chance(.35)?`lob`:`top`,{kind:h,tx:p*1.1,ty:8.8,pow:.3}):f<12&&f>7&&n>.75&&Math.abs(s.y)>12.6&&o.chance((this.surf===`C`?.07:.05)*(.4+t.a[z.TO])*(c===`T`?1.6:1))?{kind:`drop`,tx:p*2.7,ty:2.7,pow:.4}:(m>.72&&o.chance(this.surf===`G`||this.surf===`I`?.55:.38)?h=`flat`:!r&&o.chance((t.p.bh===1?.3:.1)+t.a[z.SL]*.12+(this.surf===`G`?.12:0))&&(h=`slice`),{kind:h,tx:p*g+o.norm(0,.25),ty:_,pow:W(.45,1,m)})}},$=(e,t,n)=>[W(e[0],t[0],n),W(e[1],t[1],n),W(e[2],t[2],n)],dh=e=>e*e*(3-2*e);function eg(e,t,n,r,i,a){let o=n.p.h/186,s=n.p.hand===`D`?1:-1,c=Math.hypot(n.vx,n.vy),l=U(c/5,0,1),u=n.run*2.5,d=e=>t(n.x+n.f*e[0],n.y+n.f*e[1],e[2]*o),f=c>.3?n.vx*n.f/c:0,p=c>.3?n.vy*n.f/c:0,m=Math.abs(Math.sin(u))*.05*l,h=n.swing?.kind===`serve`?-.02:.08*(1-l*.4),g=.08+l*.08,_=.93-h+m,v=1.45-h+m,y=[],b=[];for(let e of[-1,1]){let t=Math.sin(u+(e>0?Math.PI:0)),n=Math.max(0,Math.cos(u+(e>0?Math.PI:0)))*.24*l,r=[e*W(.24,.1,l)+f*t*.42*l,p*t*.42*l,.05+n];y.push(r),b.push([W(e*.1,r[0],.5)+e*.03,r[1]*.5+.12+n*.4,(_+r[2])*.5])}let x=[[-.1,0,_],[.1,0,_]],S=0,C=[.16*s,.38,1.02-h],w=[.02*s,.55,1.42-h],T=[-.08*s,.42,1.12-h],E=!0,D=n.swing,O=r.server===i&&(r.phase===`toss`||r.phase===`pre`);if(D&&D.kind!==`serve`&&D.kind!==`smash`){let e=D.side*n.f,t=U(D.z/o,.35,1.9),r=dh(U(D.t/.2,0,1)),i=dh(U((D.t-.34)/.2,0,1)),a=[.52*e,.42,t],s=[.98*e,.5,t+.02],c=[-.28*e,.36,1.5],l=[-.62*e,.05,1.72],u=D.kind===`vol`?.25:1;C=$($(a,c,r*u),C,i),w=$($(s,l,r*u),w,i),S=W(.5,-.5,r)*e*(1-i),(E=D.kind===`bh`&&n.p.bh===2)||(T=[-.45*e,.2,1.15])}else if(D){let e=dh(U(D.t/.22,0,1)),t=dh(U((D.t-.4)/.28,0,1));E=!1,C=$($([.2*s,.25,2.12],[-.3*s,.5,.95],e),C,t),w=$($([.22*s,.34,2.72],[-.55*s,.45,.7],e),w,t),T=$([-.2*s,.2,1.1],T,t)}else if(O){if(E=!1,r.phase===`toss`){let e=dh(U(r.meter/.7,0,1));C=$([.25*s,.3,.95],[.38*s,-.12,1.72],e),w=$([.2*s,.7,1],[.3*s,-.3,2.2],e),T=$([-.15*s,.4,.95],[-.15*s,.35,2.05],dh(U(r.meter/.5,0,1))),r.meter>.85&&(T=[-.3*s,.3,1.3])}else C=[.22*s,.35,.95],w=[.18*s,.8,1.05],T=[-.05*s,.45,.92]}else if(n.armed&&n.g&&r.phase===`live`&&r.last!==i){let e=Math.sign((r.ball.x+r.ball.vx*n.g.t*.7-n.x)*n.f)||s,t=e===s,i=dh(U(n.prep/.25,0,1)),a=dh(U(1-n.g.t/.13,0,1)),c=U(n.g.z/o,.35,1.8),l=[.6*e,-.3,1.12],u=[.92*e,-.62,1.5];C=$($(C,l,i),[.52*e,.42,c],a),w=$($(w,u,i),[.98*e,.5,c],a),S=.6*e*i*(1-a*.3),(E=!t&&n.p.bh===2)||(T=[.1*e,.42,1.2])}else if(l>.3){E=!1;let e=Math.sin(u)*.25;C=[.32*s,.2+e,1.05],w=[.4*s,.65+e,1.25],T=[-.32*s,.2-e,1.05]}E&&(T=$(C,w,.18));let ee=Math.cos(S),te=Math.sin(S),k=[[-.2*ee,-.2*te*-1+g,v],[.2*ee,.2*te*-1+g,v]],A=(t,n,r)=>{e.strokeStyle=r,e.lineCap=e.lineJoin=`round`,e.beginPath();let i=0;for(let n of t){let[r,a,o]=d(n);i=o,n===t[0]?e.moveTo(r,a):e.lineTo(r,a)}e.lineWidth=Math.max(1,n*i),e.stroke()},ne=+(s>0),j=(e,t)=>{let n=$(e,t,.5);return[n[0]+n[0]*.15,n[1]-.06,n[2]-.1]},M=()=>{A([C,$(C,w,.45)],.035,`#1b1d1e`);let[t,n,r]=d($(C,w,.78)),[i,a]=d(C),[o,s]=d(w),c=Math.atan2(s-a,o-i),l=Math.hypot(o-i,s-a);e.save(),e.translate(t,n),e.rotate(c),e.beginPath(),e.ellipse(0,0,Math.max(l*.3,.13*r),.125*r,0,0,7),e.fillStyle=`rgba(255,255,255,.28)`,e.fill(),e.lineWidth=Math.max(1,.03*r),e.strokeStyle=`#1b1d1e`,e.stroke(),e.restore()},N=()=>{A([k[ne],j(k[ne],C),C],.085,a.skin),A([k[ne],$(k[ne],j(k[ne],C),.6)],.125,a.shirt)},re=()=>{A([k[1-ne],j(k[1-ne],T),T],.085,a.skin),A([k[1-ne],$(k[1-ne],j(k[1-ne],T),.6)],.125,a.shirt)},[ie,P,F]=t(n.x+.12,n.y,0);e.fillStyle=`rgba(10,14,16,.24)`,e.beginPath(),e.ellipse(ie,P,.48*F,.19*F,0,0,7),e.fill();let I=n.f<0,ae=C[1]>.1;!I&&ae&&(M(),re(),N());for(let e of[0,1]){A([x[e],b[e],y[e]],.115,a.skin),A([$(b[e],y[e],.72),y[e]],.12,`#f4f4f0`);let t=[y[e][0],y[e][1]+.12,y[e][2]];A([y[e],t],.115,`#22262a`),A([x[e],$(x[e],b[e],.72)],.19,a.shorts)}e.fillStyle=a.shirt;let oe=[d(k[0]),d(k[1]),d([.15,0,_-.02]),d([-.15,0,_-.02])];e.beginPath(),oe.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e.fill(),e.strokeStyle=a.shirt,e.lineJoin=`round`,e.lineWidth=.12*F,e.stroke(),A([[-.13,0,_-.03],[.13,0,_-.03]],.13,a.shorts);let se=[0,g+.05,v+.27];A([[0,g,v],se],.1,a.skin);let[ce,L,le]=d(se),ue=.128*le;e.fillStyle=a.skin,e.beginPath(),e.ellipse(ce,L,ue*.88,ue*1.08,0,0,7),e.fill(),a.bald||(e.fillStyle=a.hair,e.beginPath(),I?(e.ellipse(ce,L-ue*.28,ue*.95,ue*.92,0,Math.PI,0),e.closePath()):e.ellipse(ce,L-ue*.12,ue*.96,ue*1.04,0,0,7),e.fill()),a.band&&(e.strokeStyle=a.band,e.lineWidth=Math.max(1,ue*.3),e.beginPath(),e.moveTo(ce-ue*.92,L-ue*.24),e.lineTo(ce+ue*.92,L-ue*.24),e.stroke()),(I||!ae)&&(re(),N(),M())}var tg={H:{court:`#3a6f9c`,out:`#5f8f6c`,line:`#f3f4ee`,wall:`#24453a`,wall2:`#1c372f`},C:{court:`#c4643c`,out:`#b7572f`,line:`#f3ebdf`,wall:`#2f4a3c`,wall2:`#263d31`},G:{court:`#6f9a4b`,out:`#5d883e`,line:`#f5f6ee`,wall:`#23402d`,wall2:`#1b3323`,band:`#7aa554`},I:{court:`#4a7487`,out:`#2e4b59`,line:`#eef2f1`,wall:`#1b2a31`,wall2:`#142026`}},ng={Melbourne:{court:`#2f86b8`,out:`#4fa3cc`,wall:`#1d4f73`,wall2:`#173f5c`},"Nova York":{court:`#3b64a0`,out:`#5c8e63`},"Indian Wells":{court:`#6a5f95`,out:`#5c8a68`},Miami:{court:`#2b6ea6`,out:`#3f97a5`},Turim:{court:`#2d5f9e`,out:`#26404f`},Paris:{},Dubai:{court:`#3b6fae`,out:`#5b9470`},Xangai:{court:`#4b61a0`,out:`#5b9470`},Acapulco:{court:`#2f6fb0`,out:`#2f8a9a`},Dallas:{court:`#33557a`,out:`#7a868c`}},rg=class{cv;surf;city;tier;kits;bg=document.createElement(`canvas`);w=0;h=0;dpr=1;portrait=!1;P;trail=[];dust=[];flash=null;markN=0;constructor(e,t,n,r,i){this.cv=e,this.surf=t,this.city=n,this.tier=r,this.kits=i}resize(){let e=this.cv.getBoundingClientRect();if(this.dpr=Math.min(2,devicePixelRatio||1),this.w=Math.round(e.width),this.h=Math.round(e.height),!this.w||!this.h)return;for(let e of[this.cv,this.bg])e.width=this.w*this.dpr,e.height=this.h*this.dpr;let{w:t,h:n}=this,r=this.portrait=n>t*1.05,i=r?20:9.6,a=r?25:26,o=Math.atan(i/(a+(r?1:3))),s=Math.cos(o),c=Math.sin(o),l=(e,t=0)=>{let n=e+a,r=t-i;return[n*s-r*c,n*c+r*s]},[u]=l(-12.5),d=(r?.495:.4)*t*u/(r?5.9:7.2),[f,p]=l(-15.6),[m,h]=l(12.5),g=(r?.66:.72)*n/(h/m-p/f),_=Math.min(d,g),v=n*(r?.78:.985)+_*p/f;this.P=(e,n,r)=>{let[i,a]=l(n,r),o=_/i;return[t/2+o*e,v-o*a,o]},this.drawBg()}poly(e,t,n){e.fillStyle=n,e.beginPath(),t.forEach((t,n)=>{let[r,i]=this.P(...t);n?e.lineTo(r,i):e.moveTo(r,i)}),e.closePath(),e.fill()}drawBg(){let e=this.bg.getContext(`2d`),t=((e,t)=>({...tg[e],...e===`H`||t===`Turim`?ng[t]??{}:{}}))(this.surf,this.city),n=new ei(77),{w:r,h:i,surf:a,tier:o}=this;e.setTransform(this.dpr,0,0,this.dpr,0,0);let s=a===`I`,c=19.5,l=10.2;e.fillStyle=s?`#10181c`:o===0?`#c9d8dc`:`#b9ccd3`,e.fillRect(0,0,r,i);let u=(t,n,r,i,a)=>this.poly(e,[[t,n,0],[r,n,0],[r,i,0],[t,i,0]],a);if(o===0&&!s){for(let t=0;t<40;t++){let t=n.range(-30,30),[r,i,a]=this.P(t,28.5,0);e.fillStyle=n.pick([`#5e7f63`,`#527257`,`#6b8b6c`]),e.beginPath(),e.ellipse(r,i-3.4*a,n.range(1.6,3)*a,n.range(2.6,4.6)*a,0,0,7),e.fill()}this.poly(e,[[-40,27.5,0],[40,27.5,0],[40,27.5,2.4],[-40,27.5,2.4]],`#4f6d54`)}this.poly(e,[[-60,-14.5,0],[60,-14.5,0],[60,27.5,0],[-60,27.5,0]],o===0?`#8c9a83`:t.wall2);let d=o===0?0:o===1?5:15,f=[`#d9cdb8`,`#b8533d`,`#eceae2`,`#3e5f78`,`#c9a46b`,`#6f7f77`,`#2b3136`,`#d8b9a0`,`#8d4a3c`,`#f0ddc4`],p=e=>e%2?`#3a4a50`:`#34434a`;for(let t=d-1;t>=0;t--){let r=19.9+t*.85,i=2+t*.55;this.poly(e,[[-19.2,r,i-.6],[19.2,r,i-.6],[19.2,r,i+.35],[-19.2,r,i+.35]],p(t));for(let t=-10.2-8.6;t<18.799999999999997;t+=.56)if(n.chance(o===1?.5:.9)){let[a,o,s]=this.P(t+n.range(-.08,.08),r,i+.5);e.fillStyle=n.pick(f),e.fillRect(a-.17*s,o-.05*s,.34*s,.5*s),e.fillStyle=n.pick([`#e6bd9c`,`#c98f68`,`#8d5a3b`,`#f0cdb0`,`#5d3a26`]),e.beginPath(),e.arc(a,o-.12*s,.125*s,0,7),e.fill()}}for(let t of[-1,1])for(let r=(o===2?9:0)-1;r>=0;r--){let i=10.6+r*.85,a=1.4+r*.5;this.poly(e,[[t*i,-13,a-.6],[t*i,c,a-.6],[t*(i+.85),c,a],[t*(i+.85),-13,a]],p(r));for(let r=-12;r<c;r+=.62)if(n.chance(.88)){let[o,s,c]=this.P(t*(i+.3),r,a+.35);e.fillStyle=n.pick(f),e.fillRect(o-.17*c,s-.05*c,.34*c,.5*c),e.fillStyle=n.pick([`#e6bd9c`,`#c98f68`,`#8d5a3b`,`#f0cdb0`]),e.beginPath(),e.arc(o,s-.12*c,.12*c,0,7),e.fill()}}if(u(-10.2,-24,l,c,t.out),a===`G`){for(let e=0;e<14;e++)e%2?u(-Q.D,-Q.L+e*Q.L*2/14,Q.D,-Q.L+(e+1)*Q.L*2/14,t.band):u(-Q.D,-Q.L+e*Q.L*2/14,Q.D,-Q.L+(e+1)*Q.L*2/14,t.court);for(let t=0;t<260;t++){let t=n.chance(.5)?1:-1,[r,i,a]=this.P(n.norm(0,1.5),t*(Q.L+n.norm(.2,.45)),0);e.fillStyle=`rgba(168,150,92,.22)`,e.beginPath(),e.ellipse(r,i,.3*a,.1*a,0,0,7),e.fill()}}else u(-Q.D,-Q.L,Q.D,Q.L,t.court);if(a===`C`)for(let t=0;t<900;t++){let[t,r,i]=this.P(n.range(-10.2,l),n.range(-18,c),0);e.fillStyle=n.chance(.5)?`rgba(90,30,10,.07)`:`rgba(255,220,190,.08)`,e.beginPath(),e.ellipse(t,r,n.range(.05,.5)*i,.05*i,0,0,7),e.fill()}this.poly(e,[[-10.2,c,0],[l,c,0],[l,c,1.5],[-10.2,c,1.5]],t.wall);for(let n of[-1,1])this.poly(e,[[n*l,-24,0],[n*l,c,0],[n*l,c,1.1],[n*l,-24,1.1]],t.wall2);{let[t,n,r]=this.P(0,c,.42);e.fillStyle=`rgba(255,255,255,.82)`,e.font=`800 ${.95*r}px "Sofia Sans Extra Condensed", sans-serif`,e.textAlign=`center`,e.fillText(this.city.replace(/ \d+$/,``).toUpperCase(),t,n)}if(o===0&&!s){e.strokeStyle=`rgba(40,55,50,.4)`,e.lineWidth=1;for(let t=-10.2;t<=l;t+=1.7){let[n,r]=this.P(t,c,1.5),[i,a]=this.P(t,c,3.6);e.beginPath(),e.moveTo(n,r),e.lineTo(i,a),e.stroke()}let[t,n]=this.P(-10.2,c,3.6),[r]=this.P(l,c,3.6);e.beginPath(),e.moveTo(t,n),e.lineTo(r,n),e.stroke()}let m=(e,n,r,i,a=.05)=>{e===r?u(e-a/2,n,e+a/2,i,t.line):u(e,n-a/2,r,n+a/2,t.line)},{L:h,W:g,D:_,S:v}=Q;for(let e of[-1,1])m(-_,e*h,_,e*h,.12),m(-g,e*v,g,e*v,.07),m(0,e*h-.1*e,0,e*h),m(e*g,-h,e*g,h,.06),m(e*_,-h,e*_,h,.06),u(-.03,e*h-e*.25,.03,e*h,t.line);m(0,-v,0,v,.06)}net(e){let t=[],n=[];for(let e=-5.03;e<=5.04;e+=.503){let r=this.P(e,0,dm(e)),i=this.P(e,0,0);t.push([r[0],r[1]]),n.push([i[0],i[1]])}e.fillStyle=`rgba(16,20,22,.42)`,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),[...n].reverse().forEach(([t,n])=>e.lineTo(t,n)),e.fill(),e.strokeStyle=`rgba(16,20,22,.35)`,e.lineWidth=1,e.beginPath();for(let r=0;r<t.length;r++)e.moveTo(...t[r]),e.lineTo(...n[r]);for(let r=1;r<4;r++)t.forEach(([t,i],a)=>{let o=i+(n[a][1]-i)*r/4;a?e.lineTo(t,o):e.moveTo(t,o)});e.stroke();let r=this.P(0,0,1)[2];e.strokeStyle=`#f6f6f1`,e.lineWidth=Math.max(2,.07*r),e.lineCap=`butt`,e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.stroke(),e.beginPath(),e.moveTo(...t[10]),e.lineTo(...n[10]),e.stroke(),e.strokeStyle=`#1b1f21`,e.beginPath();for(let r of[0,20])e.moveTo(...t[r]),e.lineTo(...n[r]);e.stroke()}onBounce(e,t,n,r){if(this.flash={x:e,y:t,t:0,in:n},this.surf===`I`||this.surf===`H`)return;let i=this.surf===`C`?9:5;for(let n=0;n<i;n++)this.dust.push({x:e,y:t,z:.02,vx:(Math.random()-.5)*1.6,vy:(Math.random()-.5)*1.6+r*.05,vz:Math.random()*1.5+.3,t:0})}draw(e,t){let n=this.cv.getContext(`2d`),r=e.ball;if(n.setTransform(1,0,0,1,0,0),n.drawImage(this.bg,0,0),n.setTransform(this.dpr,0,0,this.dpr,0,0),this.surf===`C`)for(let t of e.marks){let[e,r,i]=this.P(t.x,t.y,0);n.fillStyle=`rgba(96,34,14,.38)`,n.beginPath(),n.ellipse(e,r,.07*i,.09*i,0,0,7),n.fill()}if(this.surf===`C`)for(let t of e.act)Math.hypot(t.vx,t.vy)>3.6&&Math.random()<.3&&this.dust.push({x:t.x,y:t.y,z:.02,vx:t.vx*.2,vy:t.vy*.2,vz:.5,t:0});let i=e.act[0];if(i.human&&e.phase===`live`&&e.last===1&&e.diff!==`elite`){let t=e.intercept(0);if(t&&!t.out){let[e,r,i]=this.P(t.x,t.y,0);n.strokeStyle=`rgba(232,238,92,.8)`,n.lineWidth=Math.max(1.5,.05*i),n.beginPath(),n.ellipse(e,r,.45*i,.2*i,0,0,7),n.stroke()}}let a=()=>{if(!(e.ballOn||e.phase===`toss`||e.phase===`pre`))return;let t=r.x,i=r.y,a=r.z,o=e.act[e.server];if(e.phase===`pre`||e.phase===`toss`){let n=o.p.hand===`D`?1:-1,r=e.phase===`toss`?e.meter:0;t=o.x-o.f*.12*n*(1-r),i=o.y+o.f*.42,a=r<.25?1+r*3:1.75+2.35*(1-((r-.62)/.42)**2)-.35,e.phase===`pre`&&(a=.95)}let[s,c]=this.P(t,i,0),[l,u,d]=this.P(t,i,a);if(n.fillStyle=`rgba(8,12,14,.32)`,n.beginPath(),n.ellipse(s,c,.085*d,.045*d,0,0,7),n.fill(),e.phase===`live`&&this.trail.push([l,u,d]),this.trail.length>7&&this.trail.shift(),e.phase!==`live`&&(this.trail.length=0),this.trail.length>2){n.lineCap=`round`;for(let e=1;e<this.trail.length;e++)n.strokeStyle=`rgba(236,240,120,${e/this.trail.length*.4})`,n.lineWidth=.11*d*e/this.trail.length,n.beginPath(),n.moveTo(this.trail[e-1][0],this.trail[e-1][1]),n.lineTo(this.trail[e][0],this.trail[e][1]),n.stroke()}n.fillStyle=`#e6ee4a`,n.strokeStyle=`rgba(30,40,10,.55)`,n.lineWidth=1,n.beginPath(),n.arc(l,u,Math.max(3,.085*d),0,7),n.fill(),n.stroke()};eg(n,this.P,e.act[1],e,1,this.kits[1]),r.y>0&&a(),this.net(n),r.y<=0&&r.y>i.y&&a(),eg(n,this.P,i,e,0,this.kits[0]),r.y<=0&&r.y<=i.y&&a();for(let e of this.dust){e.t+=t,e.x+=e.vx*t,e.y+=e.vy*t,e.z=Math.max(0,e.z+e.vz*t),e.vz-=3*t;let[r,i,a]=this.P(e.x,e.y,e.z);n.fillStyle=this.surf===`C`?`rgba(226,150,110,${.55*(1-e.t/.7)})`:`rgba(190,205,140,${.5*(1-e.t/.7)})`,n.beginPath(),n.arc(r,i,(.03+e.t*.12)*a,0,7),n.fill()}if(this.dust=this.dust.filter(e=>e.t<.7),this.flash){this.flash.t+=t;let e=this.flash,[r,i,a]=this.P(e.x,e.y,0);e.t>.45?this.flash=null:(n.strokeStyle=e.in?`rgba(255,255,255,${.7-e.t*1.5})`:`rgba(214,48,32,${1-e.t*2})`,n.lineWidth=e.in?1.5:3,n.beginPath(),n.ellipse(r,i,(.12+e.t*.7)*a,(.05+e.t*.3)*a,0,0,7),n.stroke())}if(i.human&&e.server===0&&e.phase===`toss`){let[t,r,a]=this.P(i.x,i.y,0),o=Math.max(84,1.9*a),s=Math.min(this.h-16,r+.5*a);n.fillStyle=`rgba(16,20,22,.8)`,n.fillRect(t-o/2,s,o,9);let c=e=>t-o/2+o*Math.min(1,e/1.12);n.fillStyle=`#e6ee4a`,n.fillRect(c(.745),s,c(.815)-c(.745),9),n.fillStyle=`#fff`,n.fillRect(c(e.meter)-1.5,s-3,3,15)}if(i.human&&i.armed&&e.last===1&&e.phase===`live`){let[e,t,r]=this.P(i.x,i.y,0),a=Math.max(50,1.1*r),o=Math.min(1,i.prep/.95),s=Math.min(this.h-14,t+.42*r);n.fillStyle=`rgba(16,20,22,.75)`,n.fillRect(e-a/2,s,a,5),n.fillStyle=`#e6ee4a`,n.fillRect(e-a/2,s,a*o,5)}}},ig=e=>K.w.players.find(t=>t.id===e),ag=e=>{let t=ig(e);if(t)return`${t.first[0]}. ${t.last}`;let n=K.w.names[e];return n?`${n[0][0]}. ${n[1]}`:`Aposentado`},og={direto:`Entra direto`,quali:`Quali`,fora:`Fora da lista`,convite:`Só classificados`,fechado:``};function sg({e,W:t,act:n}){let r=J(),i=au(K.w,r,e),a=eu(r,e,K.w.user),o=nm(e);return X(`div`,{class:`ev`,children:[X(`span`,{class:`b S-${e.surf}`}),X(`button`,{type:`button`,class:`n`,onClick:()=>uf({k:`event`,id:e.id}),children:[X(`b`,{children:V(e)}),` `,X(up,{c:e.nat}),X(`div`,{class:`sm mut`,children:[o||un[e.cat],`, `,nn[e.surf].toLowerCase(),`. Campeão `,rp((e.cat===`Finals`?1500:rr(e).m[0])??0),` pts. Custo `,Y(a.travel+a.stay)]})]}),X(`div`,{class:`a`,children:[X(`span`,{class:`st ${i}`,children:og[i]}),n]}),void 0]})}var cg=e=>{let t=au(K.w,J(),e);return(t===`direto`?0:t===`quali`?1:t===`convite`?6:5)*20+(J().pts?dn.indexOf(e.cat):-dn.indexOf(e.cat))+(e.nat===J().nat?-3:0)+(H[e.nat].cont===H[J().nat].cont?-.9:0)};function lg(e){let t=function(e,t){return nf(e,n=>{let r=B[t],i=rf(e),a=as(e),o=e=>a.get(e);if(r.cat===`Finals`||r.cat===`NextGen`){let i=ds(e,r.cat).map(e=>e.id);if(!i.includes(e.me))return`out`;af(e,n),e.live=so(t,e.W,i,n)}else{let a=ls(e,r,[...af(e,n).get(t)??[],e.me],o,n);if(a.meStatus===`out`||!a.meStatus)return`out`;if(e.live=a.live,a.meStatus!==`direct`)return of(e,r,i),sf(e,n),a.meStatus}return of(e,r,i),sf(e,n),`direct`})}(K.w,e.id);t===`out`?np(`A lista de ${V(e)} fechou acima do seu ranking. Escolha outro torneio.`):(np(t===`direct`?`Você entrou direto na chave.`:t===`wc`?`Convite! A organização te deu um wild card.`:`Você joga o quali.`),lf(`torneio`)),ep()}function ug(e){K.report=function(e,t){return nf(e,n=>{let r=rf(e),i=e.live,a=af(e,n),o=r.pts?r.rank:0,s=r.pts,c=null,l=1;if(e.lastWeek=[],i){let t=as(e);(c=us(e,i,e=>t.get(e)).find(t=>t.id===e.me)??null)&&function(e,t,n){e.players.find(t=>t.id===e.me);let r=e.user,i=er(t.cat)?.2:.1;if(sl(e,`${un[t.cat]} ${V(t)}: ${lr(t,n.code).toLowerCase()}`,n.money),r.earned+=n.money,sl(e,`Imposto retido na fonte`,-n.money*i),r.staff.coach&&n.money>2e3&&sl(e,`Bônus do técnico (10%)`,-n.money*.1),r.loan>0&&n.money>0){let t=Math.min(r.loan,Math.round(n.money*.3));r.loan-=t,sl(e,`Parcela do empréstimo`,-t)}n.code===0?ol(e,`Título em ${V(t)}! ${un[t.cat]}, +${n.pts} pontos.`,`ok`):n.code<=3&&ol(e,`${sn[n.code]} em ${V(t)}. +${n.pts} pontos.`,`ok`)}(e,B[i.ev],c),B[i.ev].len>1&&c&&c.code<=4&&(l=2)}for(let t of ln[is(e.W)])t.mand&&t.id!==i?.ev&&r.inj<=0&&r.pts&&e.cuts[t.id]&&r.rank<=e.cuts[t.id][0]&&(r.res.push([e.W+t.len,t.id,0,7,rs(e.W),1]),ol(e,`Você não jogou ${un[t.cat]} de ${V(t)}: zero obrigatório no ranking.`,`bad`));ec(e,n,i,a);let u=function(e,t,n){let r=e.user,i=e.players.find(t=>t.id===e.me),a=[],o=i.inj>0,s=Array(14).fill(0),c=r.staff.physio?.lv??0;if(n.ev){s=ul(e,i,U(.55-n.matches*.09,.05,.55),t,n.matches),i.fat+=4+(r.lastSurf===n.ev.surf?0:4)+dl(i.nat,n.ev.nat)*2.5,r.lastSurf=n.ev.surf;let a=tn.indexOf(n.ev.surf);i.aff[a]=U(i.aff[a]+.22+n.matches*.13,20,95)}else if(o)i.fat=Math.max(0,i.fat-22);else if(n.plan===`train`){s=ul(e,i,1,t),i.fat+=[0,1,9,19][r.load];let n=r.staff.coach?.skills.map(e=>tl(e).surf).find(Boolean);if(n){let e=tn.indexOf(n);i.aff[e]=U(i.aff[e]+.25,20,95)}}else n.plan===`rest`?(i.fat=Math.max(0,i.fat-26),s=ul(e,i,.1,t)):(s=ul(e,i,.35,t),i.fat+=6,sl(e,`Aulas no clube`,620));for(let e=0;e<n.len;e++)i.fat=Math.max(0,i.fat*(.7-c*.0016)-1);i.form=U(i.form*.88+t.norm(0,.55)+(n.matches>1?.3*Math.min(3,n.matches-1):0)-(!n.ev&&n.plan!==`train`?.15:0),-4,4);for(let t=0;t<n.len;t++)sl(e,`Salários da comissão`,-tu(r)),sl(e,`Moradia e alimentação`,-(i.rank<150?700:i.rank<400?260:110)),r.sponsor&&(sl(e,`Patrocínio ${r.sponsor.name}`,r.sponsor.week),r.sponsor.until<=e.W+t&&(ol(e,`Contrato com ${r.sponsor.name} terminou.`),r.sponsor=null,r.tiers=[]));if(o)i.inj-=n.len,i.inj<=0&&(i.inj=0,ol(e,`Liberado pelo departamento médico. Pode voltar a jogar.`,`ok`));else{let o=(.0035+Math.max(0,i.fat-32)*.0011+(!n.ev&&r.load===3&&n.plan===`train`?.012:0))*(1-c*.006)*n.len;t.chance(o)&&(i.inj=Math.max(1,Math.round(t.range(1,7)*(1-c*.004))),r.injName=t.pick([`abdominal`,`coxa`,`punho`,`ombro`,`tornozelo`,`lombar`,`cotovelo`]),ol(e,`Lesão: ${r.injName}. ${i.inj} semana${i.inj>1?`s`:``} parado.`,`bad`),a.push(`lesão`))}if(r.money<0){let t=2027+e.W/52-i.born,n=Math.floor(e.W/52);if(t<23&&r.grants<=n)r.grants=n+1,sl(e,`Bolsa da federação`,5e3),ol(e,`Sem caixa: a federação liberou uma bolsa anual de US$ 5.000.`,`ok`);else{let t=Math.max(4e3,-r.money+3e3);r.loan+=Math.round(t*1.15),sl(e,`Empréstimo`,t),ol(e,`Conta no vermelho: empréstimo de US$ ${Math.round(t)} com 15% de juros. 30% dos prêmios vão para a dívida.`,`bad`)}}return{gains:s,notes:a}}(e,n,{ev:i?B[i.ev]:null,matches:e.played,plan:t,len:l}),d=i?i.m.r[i.m.r.length-1][0]:null;if(e.lastLive=i,e.live=null,e.ents=null,e.played=0,tc(e,n),l===2){let t=e.lastWeek;ec(e,n,null),tc(e,n),e.lastWeek=[...t,...e.lastWeek]}return delete e.user.plan[e.W-1],delete e.user.plan[e.W-2],function(e,t){let n=e.user,r=e.players.find(t=>t.id===e.me);if(n.hist.push({W:e.W,rank:r.pts?r.rank:0,pts:r.pts,lv:+oi(r).toFixed(1)}),e.W-n.marketW>=13&&al(e,t),r.pts&&!n.sponsor){for(let i=ru.length-1;i>=0;i--)if(r.rank<=ru[i][0]&&!n.tiers.includes(i)){iu(e,i,t);break}}if(r.pts&&n.sponsor){for(let i=ru.length-1;i>n.sponsor.tier;i--)if(r.rank<=ru[i][0]&&!n.tiers.includes(i)){iu(e,i,t);break}}for(let t of[1e3,500,200,100,50,20,10,5,1])if(r.pts&&r.rank<=t&&!n.news.some(e=>e.t.startsWith(`Top ${t}`)||e.t.startsWith(`Número 1`))&&n.hist.slice(0,-1).every(e=>!e.rank||e.rank>t)){ol(e,t===1?`Número 1 do mundo.`:`Top ${t}! Melhor ranking da carreira: ${r.rank}.`,`ok`);break}}(e,n),{outcome:c,ev:i?B[i.ev]:null,gains:u.gains,from:o,to:r.pts?r.rank:0,ptsFrom:s,ptsTo:r.pts,champ:d}})}(K.w,e),K.tab=`inicio`,ep()}var dg=[[`tudo`,`Tudo`,dn],[`tour`,`ATP`,[`GS`,`1000`,`500`,`250`,`Finals`,`NextGen`]],[`ch`,`Challenger`,[`CH175`,`CH125`,`CH100`,`CH75`,`CH50`]],[`itf`,`M15 e M25`,[`M25`,`M15`]]];function e_({id:e}){let t=K.w,n=B[e],r=J(),i=rr(n),a=or(n),o=ur(n),s=t.cuts[e],c=eu(r,n,t.user),l=Math.log2(o.slots),u=n.cat===`Finals`||n.cat===`NextGen`,d=i.m.map((e,t)=>[sn[t],e,a.m[t]]),f=Object.keys(t.champs).map(Number).filter(n=>t.champs[n][e]).sort((e,t)=>t-e);return X(rm,{onClose:()=>uf(null),children:X(`div`,{class:`stk`,children:[X(`div`,{class:`hero S-${n.surf}`,style:`margin:44px 0 0`,children:[X(`div`,{children:[X(`h1`,{children:V(n)}),X(`p`,{children:[nm(n)||un[n.cat],`, `,H[n.nat].name]})]}),X(`p`,{children:[ap((rs(t.W)-2027)*52+n.w),n.len>1?`, duas semanas`:``]})]}),X(`dl`,{class:`cols e`,style:`gap:12px;grid-template-columns:1fr 1fr`,children:[X(`div`,{children:[X(`dt`,{class:`mut sm`,children:`Piso`}),X(`dd`,{children:X(`b`,{children:[nn[n.surf],n.surf===`H`||n.surf===`I`?n.speed>.04?`, rápido`:n.speed<-.04?`, lento`:``:``]})})]}),X(`div`,{children:[X(`dt`,{class:`mut sm`,children:`Chave`}),X(`dd`,{children:X(`b`,{children:[n.draw,` jogadores`,u?``:`, quali de ${o.qsize}`]})})]}),X(`div`,{children:[X(`dt`,{class:`mut sm`,children:`Corte na última edição`}),X(`dd`,{children:X(`b`,{children:s?`Direto até nº ${s[0]}${s[1]<9999?`, quali até nº ${s[1]}`:`, quali com vagas`}`:u?`Os 8 melhores da corrida`:`Sem dados`})})]}),X(`div`,{children:[X(`dt`,{class:`mut sm`,children:`Seu custo`}),X(`dd`,{children:X(`b`,{children:Y(c.travel+c.stay)})})]})]}),u?X(`p`,{children:n.cat===`Finals`?`Grupos, semifinal e final. Cada vitória nos grupos vale ${ir.win} pontos, a semi ${ir.sf} e a final ${ir.f}. Campeão invicto: 1.500.`:`Oito melhores da temporada com até 20 anos. Sets até 4 games, sem vantagem, melhor de 5. Não vale pontos.`}):X(`table`,{children:[X(`thead`,{children:X(`tr`,{children:[X(`th`,{children:`Rodada`}),X(`th`,{class:`r`,children:`Pontos`}),X(`th`,{class:`r`,children:`Prêmio`})]})}),X(`tbody`,{children:[d.slice(0,l+1).map(([e,t,n])=>X(`tr`,{children:[X(`td`,{children:e}),X(`td`,{class:`r`,children:X(`b`,{children:rp(t)})}),X(`td`,{class:`r`,children:Y(n??0)})]})),!tr(n.cat)&&X(`tr`,{children:[X(`td`,{children:`Passar o quali`}),X(`td`,{class:`r`,children:X(`b`,{children:[`+`,i.q[0]]})}),X(`td`,{class:`r`})]})]})]}),!!f.length&&X(Z,{t:`Campeões`,children:f.map(n=>X(`div`,{class:`row sb`,style:`border-bottom:1px solid var(--rule);padding:6px 0`,children:[X(`b`,{children:n}),X(`span`,{children:[ag(t.champs[n][e][0]),` `,X(`span`,{class:`mut sm`,children:[`d. `,ag(t.champs[n][e][1]),` `,t.champs[n][e][2]]})]})]}))})]})})}function t_({live:e,q:t}){let n=t?e.q:e.m,r=rt(null),i=e.seeds;nt(()=>{let e=r.current,t=[...e?.querySelectorAll(`.me`)??[]].pop();if(e&&t){let n=t.getBoundingClientRect(),r=e.getBoundingClientRect();e.scrollTop+=n.top-r.top-90,e.scrollLeft+=n.left-r.left-20}},[n.r.length,t]);let a=t?ur(B[e.ev]).qr:Math.log2(n.r[0].length);return X(`div`,{class:`brk`,ref:r,children:Array.from({length:a},(e,r)=>X(`div`,{class:`rd`,children:[X(`h3`,{children:t?a-r===1?`Última rodada`:`${r+1}ª rodada`:sn[a-r]}),X(`div`,{class:`ms`,children:Array.from({length:n.r[0].length/2**(r+1)},(e,a)=>{let o=n.r[r]?.[a*2],s=n.r[r]?.[a*2+1],c=n.r[r+1]?.[a],l=n.s[r]?.[a];return X(`div`,{class:`m`,children:[o,s].map(e=>{let n=e!=null&&e>=0?ig(e):null,r=!t&&n?i.indexOf(n.id)+1:0;return X(`button`,{type:`button`,disabled:!n,class:`${e===K.w.me?`me`:``} ${c!=null&&c===e?`w`:c==null?``:`l`}`,onClick:()=>n&&uf({k:`player`,id:n.id}),children:[X(`small`,{children:r||``}),n?`${n.first[0]}. ${n.last}`:e===-1?`bye`:``,c===e&&l?X(`span`,{class:`sc`,children:l}):null]})})})})})]}))})}function n_({a:e,b:t,surf:n}){let r=[[`Saque`,e=>e.a[0]*.6+e.a[1]*.4],[`Devolução`,e=>e.a[2]],[`Forehand`,e=>e.a[3]],[`Backhand`,e=>e.a[4]],[`Rede`,e=>(e.a[6]+e.a[7])/2],[`Físico`,e=>(e.a[8]+e.a[9]+e.a[10])/3],[`Mental`,e=>(e.a[11]+e.a[12]+e.a[13])/3],[nn[n],e=>e.aff[tn.indexOf(n)]]];return X(`div`,{class:`cmp`,style:`--sc:var(--${n})`,children:r.map(([n,r])=>X(y,{children:[X(`i`,{class:`lf ${r(e)>=r(t)?`hi`:``}`,style:`--v:${r(e)}`}),X(`span`,{children:n}),X(`i`,{class:r(t)>r(e)?`hi`:``,style:`--v:${r(t)}`})]}))})}var r_={KeyJ:`top`,KeyZ:`top`,Space:`top`,KeyK:`flat`,KeyX:`flat`,KeyL:`slice`,KeyC:`slice`,KeyI:`lob`,KeyV:`lob`,KeyU:`drop`,KeyB:`drop`},i_={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,1],KeyW:[0,1],ArrowDown:[0,-1],KeyS:[0,-1]},a_=[[`top`,`Topspin`,92,0,0],[`flat`,`Reto`,74,102,0],[`slice`,`Slice`,74,6,102],[`lob`,`Lob`,58,88,86],[`drop`,`Curta`,58,154,80]],o_={break:`Break point`,set:`Set point`,match:`Match point`,"":``},s_=[[`normal`,`Plano normal`,`Seu jogo de sempre`],[`ataque`,`Atacar`,`Bom na grama e no indoor com forehand forte`],[`solido`,`Ser sólido`,`Bom no saibro com pernas e fôlego`],[`rede`,`Subir à rede`,`Bom na grama, contra backhand fraco`],[`backhand`,`Bater no backhand`,`Bom se o backhand dele é bem pior`]],c_=class{a;b;ev;sc;e;R;hist=[];mode;view=`court`;tactic=`normal`;speed=1;acc=0;wait=0;paused=!1;call=null;callT=0;net=!1;over=!1;rng=new ei(Math.random()*2**31|0);simStats={aces:[0,0],df:[0,0]};constructor(e,t,n){this.a=e,this.b=t,this.ev=n;let r=K.w.user,i=ll(r,e);this.mode=r.mode,this.sc=new oo(K.practice?ro:co(K.w.live),+!this.rng.chance(.5)),this.R=[da(e,n.surf,i),da(t,n.surf)],this.e=new uh(e,t,n.surf,n.speed,this.rng,[!0,!1],r.diff,[i,null]),this.enter()}enter(){let e=this.sc.key();this.mode===`play`||this.mode===`key`&&e?(this.view===`panel`&&e&&this.say(o_[e],1.2),this.view=`court`,this.e.reset(this.sc.server,this.sc.court)):(this.view=`panel`,this.wait=.5)}say(e,t=1.1,n,r){this.call={t:e,s:n,n:r},this.callT=t}setMode(e){this.mode=e,K.w.user.mode=e,(e===`sim`||this.view===`panel`||this.e.phase===`pre`)&&this.enter()}award(e){let t=this.sc.server,n=this.sc.point(e);if(this.hist.push(e),n===`match`){this.over=!0,this.view=`panel`;return}n===`set`?this.say(`Set ${e===0?`seu`:`de `+this.b.last}`,1.6,this.sc.text(),e===1):n===`game`&&e!==t&&this.say(`Quebra`,1.3,e===0?`Você quebrou o saque`:`${this.b.last} quebrou`,e===1);let r=this.sc.key();n===`point`&&r&&this.view===`court`&&this.say(o_[r],1.1,void 0,!(r===`match`&&this.sc.matchPoint(0)||r===`set`&&this.sc.setPoint(0)||r===`break`&&this.sc.server===1)),this.enter()}simPoint(){let e=this.sc.server,t=function(e,t,n,r,i,a,o){let s=e.server,c=1-s,l=eo(t[s],t[c],n,r),u=e.key(),d=0;u&&(d+=(t[0].nrv-t[1].nrv)*.0016);let f=e.sets.reduce((e,t)=>e+t[0]+t[1],0)+e.g[0]+e.g[1];return f>16&&(d+=(t[0].sta-t[1].sta)*6e-5*(f-16)),i===`ataque`&&(d+=(a.a[z.FH]-a.a[z.FOC])*9e-4+(n===`C`?-.012:.006)),i===`solido`&&(d+=(a.a[z.STA]+a.a[z.SPD]-o.a[z.STA]-o.a[z.FH])*6e-4+(n===`C`?.008:-.008)),i===`rede`&&(d+=(a.a[z.VO]-o.a[z.BH])*.0014+(n===`G`?.016:n===`C`?-.024:-.004)),i===`backhand`&&(d+=(o.a[z.FH]-o.a[z.BH])*.0014-.006),l+=s===0?d:-d,U(l,.15,.95)}(this.sc,this.R,this.ev.surf,this.ev.speed,this.tactic,this.a,this.b),n=this.rng.chance(t)?e:1-e;n===e&&this.rng.chance([.02,.09,.16][this.ev.surf===`C`?0:this.ev.surf===`H`?1:2]*(e?this.b:this.a).a[0]/80)?this.simStats.aces[e]++:n!==e&&this.rng.chance(.08)&&this.simStats.df[e]++,this.award(n)}tick(e,t,n){if(this.callT>0&&(this.callT-=e)<=0&&(this.call=null),this.paused||this.over)return;if(this.view===`panel`){if(this.wait-=e,this.wait>0)return;this.acc+=e;let t=this.mode===`key`?.045:[.42,.42,.09][this.speed],n=0;for(;this.acc>t&&!this.over&&this.view===`panel`&&n++<8;)this.acc-=t,this.simPoint();n>=8&&(this.acc=0);return}let r=this.e;r.update(e);for(let e of r.events.splice(0))if(e.k===`hit`)uc.hit(e.v,e.shot===`slice`||e.shot===`drop`),this.net=!1,e.shot===`serve`&&(this.kmh=Math.round(e.v*3.6));else if(e.k===`bounce`)uc.bounce(this.ev.surf),t.onBounce(e.x,e.y,e.in,r.ball.vy);else if(e.k===`net`)uc.net(),this.net=!0;else if(e.k===`fault`&&!e.double)this.say(`Falta`,.8,`Segundo saque`,!0);else if(e.k===`point`){let t={ace:`Ace`,winner:`Vencedora`,erro:this.net?`Rede`:`Fora`,forçado:this.net?`Rede`:`Fora`,dupla:`Dupla falta`};this.say(t[e.why],1.2,e.why===`ace`?`${this.kmh} km/h`:void 0,e.w===1),uc.crowd(n,e.why===`ace`||e.why===`winner`||r.shots>9||!!this.sc.key())}r.phase===`dead`&&(r.winner<0?r.t>.75&&r.reset(this.sc.server,this.sc.court,!0):r.t>1.25&&this.award(r.winner))}kmh=0};function l_(){let e=K.w,t=e.user,n=K.practice,r=n?null:e.live,i=n?{id:-1,w:0,len:1,cat:`M15`,surf:n.surf,draw:32,city:`Treino`,nat:`BRA`,mand:!1,speed:0}:B[r.ev],a=rt(null),o=rt(null),s=rt(null),[,c]=R(0),[l,u]=R(()=>matchMedia(`(pointer:coarse)`).matches),[d,f]=R(null),[p,m]=R(null),[h,g]=R(!1);s.current||=new c_(J(),ig(n?n.opp:r.pending.opp),i);let _=s.current,v=tr(i.cat)?0:er(i.cat)?2:1;nt(()=>{let e=id(_.a.face,_.a.look,t.faceOpt),n=id(_.b.face,_.b.look);e.shirt===n.shirt&&(n.shirt=e.shirt===`#e9e7df`?`#20252a`:`#e9e7df`),i.cat===`GS`&&i.surf===`G`&&(e.shirt=n.shirt=`#f4f4ef`,e.shorts=n.shorts=`#f4f4ef`);let r=new rg(a.current,i.surf,V(i),v,[e,n]);window.__qualy={m:_,ren:r},r.resize(),document.fonts?.ready.then(()=>r.resize());let o=new ResizeObserver(()=>r.resize());o.observe(a.current),matchMedia(`(pointer:coarse)`).matches&&document.documentElement.requestFullscreen?.({navigationUI:`hide`}).catch(()=>{});let s=_.e.input,l=new Set,d=()=>{let e=0,t=0;for(let n of l)i_[n]&&(e+=i_[n][0],t+=i_[n][1]);s.mx=Math.max(-1,Math.min(1,e)),s.my=Math.max(-1,Math.min(1,t));let n=[...l].reverse().find(e=>r_[e]);s.shot=n?r_[n]:null,s.held=!!n},f=e=>{e.metaKey||e.ctrlKey||e.altKey||(sc(),e.code===`Escape`||e.code===`KeyP`?!e.repeat&&_.view===`court`&&(_.paused=!_.paused,g(!1),c(e=>e+1)):e.code===`KeyF`&&!e.repeat?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{}):_.view!==`court`||_.paused||(i_[e.code]||r_[e.code])&&(e.preventDefault(),e.repeat||(l.add(e.code),d())))},p=e=>{l.delete(e.code)&&d()},m=()=>{l.clear(),d(),document.hidden&&_.view===`court`&&(_.paused=!0,c(e=>e+1))},h=e=>{sc(),e.pointerType===`touch`&&u(!0)};addEventListener(`keydown`,f),addEventListener(`keyup`,p),addEventListener(`blur`,m),document.addEventListener(`visibilitychange`,m),addEventListener(`pointerdown`,h);let y=0,b=performance.now(),x=``,S=e=>{y=requestAnimationFrame(S);let t=Math.min(.05,(e-b)/1e3);b=e,_.tick(t,r,v),_.view===`court`&&r.w&&r.draw(_.e,_.paused?0:t);let n=`${_.hist.length}|${_.view}|${_.call?.t}|${_.call?.s}|${_.over}|${_.e.phase===`pre`}|${_.e.second}|${_.mode}`;n!==x&&(x=n,c(e=>e+1))};return y=requestAnimationFrame(S),()=>{cancelAnimationFrame(y),o.disconnect(),removeEventListener(`keydown`,f),removeEventListener(`keyup`,p),removeEventListener(`blur`,m),document.removeEventListener(`visibilitychange`,m),removeEventListener(`pointerdown`,h),document.fullscreenElement&&matchMedia(`(pointer:coarse)`).matches&&document.exitFullscreen().catch(()=>{})}},[]);let b=_.sc,x=b.labels(),S=b.key(),C=_.e.input,w=[_.a,_.b],T=(t=!1)=>{if(n){K.practice=null,ep();return}let r=t?`${b.text()}${b.text()?` `:``}${b.g[0]}-${b.g[1]} ab.`:b.text(),a=b.sets.reduce((e,t)=>e+t[0]+t[1],0)+b.g[0]+b.g[1];(function(e,t,n){e.fat=Math.min(98,e.fat+t*(n?.42:.36)*(1.3-e.a[9]/200))})(_.a,a,i.surf===`C`),function(e,t,n){nf(e,r=>{let i=e.live,a=i.pending,o=as(e),s=e=>o.get(e),c=rf(e),l=s(a.opp),u=B[i.ev],d={W:e.W,ev:i.ev,opp:l.id,name:`${l.first} ${l.last}`,nat:l.nat,rank:l.rank,won:t,score:n,code:a.code,surf:u.surf};e.user.log.unshift(d),t?(c.w++,l.l++):(c.l++,l.w++),e.played++,t&&l.rank<=100&&c.rank>l.rank+50&&ol(e,`Vitória sobre ${l.first} ${l.last}, nº ${l.rank} do mundo.`,`ok`),e.user.sponsor?.win&&t&&sl(e,`Bônus por vitória`,e.user.sponsor.win),es(i,s,r,e.me,{won:t,score:t?n:n.replace(/(\d+)-(\d+)/g,`$2-$1`)}),sf(e,r)})}(e,!t&&b.winner===0,r),K.match=!1,ep()},E={onPointerDown:e=>{let t=e.currentTarget;t.setPointerCapture(e.pointerId);let n=t.getBoundingClientRect();f({x:e.clientX-n.left,y:e.clientY-n.top,dx:0,dy:0})},onPointerMove:e=>{if(!d)return;let t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left-d.x)/46,r=(e.clientY-t.top-d.y)/46,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),C.mx=i<.18?0:n,C.my=i<.18?0:-r,f({...d,dx:n,dy:r})},onPointerUp:()=>{C.mx=C.my=0,f(null)},onPointerCancel:()=>{C.mx=C.my=0,f(null)}},D=({s:e})=>X(`div`,{class:`l`,children:[X(`span`,{class:`srv ${b.server===e?`on`:``}`}),X(`span`,{class:`n`,children:w[e].last}),X(`span`,{class:`s`,children:[b.sets.map(t=>X(`span`,{class:t[e]>t[1-e]?`c`:``,children:t[e]})),X(`span`,{class:`c`,children:b.g[e]}),X(`span`,{class:`p`,children:x[e]})]})]}),O=_.e.stats;_.e.rallies.length;let ee=_.view===`court`&&_.e.phase===`pre`&&b.server===0&&!_.call?l?`Segure um golpe e solte na faixa amarela`:`Segure J, K ou L e solte na faixa amarela. Setas miram.`:_.view===`court`&&_.hist.length<5&&b.server!==0&&_.e.phase===`pre`&&!_.call?l?`Aproxime-se da bola, segure o golpe e mire com o direcional`:`Corra até a bola, segure J e mire com as setas`:``,te=0,k=_.hist.slice(-90).map(e=>te=te*.86+(e===0?1:-1)*.14);return X(`div`,{class:`mt`,onContextMenu:e=>e.preventDefault(),children:[X(`canvas`,{ref:a,"aria-label":`Quadra`}),_.view===`court`&&X(y,{children:[X(`div`,{class:`sbd`,children:[X(D,{s:0}),X(D,{s:1}),S&&X(`div`,{class:`k`,children:o_[S]})]}),X(`div`,{class:`tr`,children:X(`button`,{onClick:()=>{_.paused=!0,g(!1),c(e=>e+1)},children:`Pausa`})}),_.call&&X(`div`,{class:`call ${_.call.n?`n`:``}`,role:`status`,children:[_.call.t,_.call.s&&X(`small`,{children:_.call.s})]}),l&&X(y,{children:[X(`div`,{class:`pad`,ref:o,...E,children:d&&X(`div`,{class:`stick`,style:`left:${d.x}px;top:${d.y}px`,children:X(`i`,{style:`transform:translate(${d.dx*40}px,${d.dy*40}px)`})})}),X(`div`,{class:`sbt`,children:a_.map(([e,t,n,r,i])=>X(`button`,{type:`button`,"aria-label":t,class:p===e?`on`:``,style:`width:${n}px;height:${n}px;right:${r}px;bottom:${i}px`,onPointerDown:t=>{t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),sc(),C.shot=e,C.held=!0,m(e)},onPointerUp:()=>{C.shot=null,C.held=!1,m(null)},onPointerCancel:()=>{C.shot=null,C.held=!1,m(null)},children:t}))})]}),ee&&X(`div`,{class:`hint`,style:l?`bottom:auto;top:calc(86px + var(--st))`:``,children:ee})]}),_.paused&&_.view===`court`&&X(`div`,{class:`ov`,children:X(`div`,{class:`md stk`,children:[X(`h1`,{children:`Pausa`}),X(`button`,{class:`btn y w`,onClick:()=>{_.paused=!1,c(e=>e+1)},children:`Voltar ao jogo`}),X(`button`,{class:`btn w`,onClick:()=>{_.paused=!1,_.setMode(_.mode===`key`?`play`:`key`),c(e=>e+1)},children:_.mode===`key`?`Jogar todos os pontos`:`Jogar só pontos decisivos`}),X(`button`,{class:`btn o w`,onClick:()=>{_.paused=!1,_.setMode(`sim`),c(e=>e+1)},children:`Simular o resto`}),h?X(`button`,{class:`btn o w bad`,onClick:()=>T(!0),children:`Confirmar desistência (derrota)`}):X(`button`,{class:`btn o w`,onClick:()=>n?T():g(!0),children:n?`Encerrar o treino`:`Desistir da partida`}),X(`p`,{class:`sm mut`,children:l?`Arraste à esquerda para mover e mirar. Segure um golpe antes da bola chegar para bater mais forte.`:`Setas ou WASD movem e miram. J topspin, K reto, L slice, I lob, U curta. Segure antes da bola chegar para bater mais forte.`})]})}),_.view===`panel`&&X(`div`,{class:`pan`,children:X(`div`,{class:`in`,children:[X(`div`,{class:`row sb wrap`,children:[X(`div`,{class:`row`,children:[X(`span`,{class:`tag S-${i.surf}`,children:V(i)}),X(`span`,{children:r?r.pending?.label??lr(i,r.pending?.code??5):`Jogo-treino`})]}),S&&!_.over&&X(`span`,{class:`tag`,style:`background:var(--bad)`,children:o_[S]})]}),X(`table`,{class:`big`,children:X(`tbody`,{children:[0,1].map(e=>X(`tr`,{children:[X(`td`,{style:`width:62px`,children:X(lp,{p:w[e],size:48})}),X(`td`,{children:[w[e].last,!_.over&&b.server===e?X(`span`,{class:`dot`,style:`margin-left:10px;border-radius:50%;border:2px solid`}):null]}),b.sets.map(t=>X(`td`,{class:`g`,style:t[e]<t[1-e]?`color:var(--mut)`:``,children:t[e]})),!_.over&&X(y,{children:[X(`td`,{class:`g`,children:b.g[e]}),X(`td`,{class:`p`,children:x[e]})]})]}))})}),_.over?X(y,{children:[X(`h1`,{children:b.winner===0?`Vitória`:`Derrota`}),X(`table`,{children:[X(`thead`,{children:X(`tr`,{children:[X(`th`,{children:_.a.last}),X(`th`,{style:`text-align:center`,children:`Estatística`}),X(`th`,{class:`r`,children:_.b.last})]})}),X(`tbody`,{children:[[`Pontos ganhos`,b.ptsWon[0],b.ptsWon[1]],[`Quebras`,`${b.brk[0]} de ${b.brkCh[0]}`,`${b.brk[1]} de ${b.brkCh[1]}`],[`Aces`,O[0].aces+_.simStats.aces[0],O[1].aces+_.simStats.aces[1]],[`Duplas faltas`,O[0].df+_.simStats.df[0],O[1].df+_.simStats.df[1]],...O[0].win+O[1].win+O[0].ue+O[1].ue>0?[[`Bolas vencedoras`,O[0].win,O[1].win],[`Erros não forçados`,O[0].ue,O[1].ue],[`Saque mais rápido`,O[0].top?`${Math.round(O[0].top)} km/h`:`–`,O[1].top?`${Math.round(O[1].top)} km/h`:`–`]]:[]].map(([e,t,n])=>X(`tr`,{children:[X(`td`,{children:X(`b`,{children:t})}),X(`td`,{style:`text-align:center`,children:e}),X(`td`,{class:`r`,children:X(`b`,{children:n})})]}))})]}),X(`button`,{class:`btn y w`,onClick:()=>T(),children:`Continuar`})]}):X(y,{children:[X(`div`,{class:`mom`,"aria-hidden":`true`,children:k.map(e=>X(`i`,{style:`--h:${Math.abs(e)*96};transform:translateY(${e>0?`-50%`:`50%`});${e<0?`background:#a9b0a5`:``}`}))}),_.mode===`key`?X(`p`,{class:`mut`,children:`Os pontos comuns são simulados. Você assume nos break, set e match points.`}):X(`div`,{class:`row wrap`,children:[X(dp,{label:`Velocidade`,v:String(_.speed),o:[[`1`,`Ao vivo`],[`2`,`Rápido`]],on:e=>{_.speed=+e,c(e=>e+1)}}),X(`button`,{class:`btn o s`,onClick:()=>{let e=0;for(;!_.over&&e++<900;)_.simPoint();c(e=>e+1)},children:`Ir para o resultado`})]}),X(`div`,{class:`pick`,children:s_.map(([e,t,n])=>X(`button`,{class:_.tactic===e?`on`:``,"aria-pressed":_.tactic===e,onClick:()=>{_.tactic=e,c(e=>e+1)},children:[X(`b`,{children:t}),X(`span`,{class:`mut sm`,children:n})]}))}),X(n_,{a:_.a,b:_.b,surf:i.surf}),X(`div`,{class:`row wrap`,children:[X(`button`,{class:`btn y`,onClick:()=>{_.setMode(`play`),c(e=>e+1)},children:`Assumir a partida`}),_.mode===`sim`&&X(`button`,{class:`btn o`,onClick:()=>{_.setMode(`key`),c(e=>e+1)},children:`Jogar só os decisivos`})]})]})]})}),X(`span`,{hidden:!0,children:cn(_.a)})]})}var u_=({s:e,act:t})=>{let n=J();return X(`div`,{style:`border-bottom:1px solid var(--rule);padding:12px 0`,class:`row`,children:[X(lp,{p:e,size:54}),X(`div`,{style:`flex:1;min-width:0`,children:[X(`h3`,{children:[cn(e),` `,X(up,{c:e.nat})]}),X(`p`,{class:`sm`,children:[`Nível `,X(`b`,{children:e.lv}),`, `,Y(e.wage),` por semana`,e.style?`. ${rn[e.style]}${cl(e,n.style)>.7?`, combina com você`:``}`:``]}),e.skills.map(e=>X(`p`,{class:`sm`,children:[X(`b`,{children:[tl(e).name,`:`]}),` `,X(`span`,{class:`mut`,children:tl(e).desc})]}))]}),X(`div`,{class:`r`,children:t})]})},d_={coach:`Acelera o treino. Suas habilidades viram bônus em jogo quando combinam com o seu estilo.`,fit:`Mais ganho físico e menos queda com a idade.`,physio:`Recuperação mais rápida e menos lesões.`,mental:`Mais frieza e foco nos pontos grandes.`};function e1({h:e}){let t=e.filter(e=>e.rank>0);if(t.length<2)return X(`p`,{class:`mut`,children:`O gráfico aparece quando você tiver ranking por duas semanas.`});let n=t[0].W,r=t[t.length-1].W,i=e=>12+146*Math.log(e)/Math.log(2200),a=e=>44+586*(e-n)/Math.max(1,r-n);return X(`svg`,{viewBox:`0 0 640 170`,style:`width:100%;height:auto`,role:`img`,"aria-label":`Ranking de ${t[0].rank} para ${t[t.length-1].rank}`,children:[[1,10,100,1e3].map(e=>X(y,{children:[X(`line`,{x1:`44`,x2:640,y1:i(e),y2:i(e),stroke:`var(--rule)`}),X(`text`,{x:`38`,y:i(e)+4,"text-anchor":`end`,"font-size":`13`,fill:`var(--mut)`,children:e})]})),X(`path`,{d:t.map((e,t)=>`${t?`L`:`M`}${a(e.W).toFixed(1)} ${i(e.rank).toFixed(1)}`).join(``),fill:`none`,stroke:`var(--ink)`,"stroke-width":`2.5`,"stroke-linejoin":`round`}),X(`circle`,{cx:a(r),cy:i(t[t.length-1].rank),r:`5`,fill:`var(--ball)`,stroke:`var(--ink)`,"stroke-width":`2`})]})}function t1({p:e}){let t=K.w,n=t.user,r=e.id===t.me,i=new Set;aa(e.res,t.W-52,t.W,i);let a=e.res.filter(e=>e[0]>t.W-52&&e[1]>=0).sort((e,t)=>t[2]-e[2]||t[0]-e[0]),o=n.log.filter(t=>t.opp===e.id),s=r?ll(n,e):null;return X(`div`,{class:`stk`,children:[X(`div`,{class:`row`,style:`align-items:flex-end;gap:18px`,children:[X(lp,{p:e,size:112}),X(`div`,{children:[X(`p`,{class:`mut`,children:H[e.nat].name}),X(`h1`,{style:`font-size:clamp(36px,5vw,60px)`,children:[e.first,X(`br`,{}),e.last]})]})]}),X(`dl`,{style:`display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:12px`,children:[[`Ranking`,e.pts?`Nº ${e.rank}`:`Sem`],[`Pontos`,rp(e.pts)],[`Melhor`,e.high<9999?`Nº ${e.high}`:`–`],[`Idade`,`${ta(e,t.W)} anos`],[`Altura`,`${(e.h/100).toFixed(2).replace(`.`,`,`)} m`],[`Joga com`,`${e.hand===`D`?`Direita`:`Esquerda`}, BH ${e.bh} mão${e.bh>1?`s`:``}`],[`Nível`,oi(e).toFixed(0)],[`Títulos`,String(e.titles.length)]].map(([e,t])=>X(`div`,{children:[X(`dt`,{class:`sm mut`,children:e}),X(`dd`,{class:`d`,style:`font-size:22px`,children:t})]}))}),X(`p`,{children:[`Estilo: `,rn[e.style].toLowerCase(),`. `,e.inj>0?X(`span`,{class:`bad`,children:[`Lesionado, `,e.inj,` semana`,e.inj>1?`s`:``,`.`]}):``]}),!r&&!!o.length&&X(Z,{t:`Contra você: ${o.filter(e=>!e.won).length} a ${o.filter(e=>e.won).length}`,children:o.map(e=>X(`p`,{style:`padding:5px 0`,children:[V(B[e.ev]),` `,rs(e.W),`: `,e.won?`você venceu`:`ele venceu`,`, `,e.score]}))}),r&&X(Z,{t:`Trajetória no ranking`,children:X(e1,{h:n.hist})}),X(`div`,{class:`cols e`,style:`grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr))`,children:[X(Z,{t:`Atributos`,children:[X(tm,{a:e.a}),s&&s.some(e=>e>.4)&&X(`p`,{class:`sm mut`,children:[`Em jogo, sua comissão soma até +`,Math.max(...s).toFixed(0),` em alguns atributos.`]})]}),X(Z,{t:`Pisos`,children:[tn.map((t,n)=>X(`div`,{class:`at`,style:`--sc:var(--${t})`,children:[X(`span`,{children:nn[t]}),X(`i`,{style:`--v:${e.aff[n]}`}),X(`b`,{children:Math.round(e.aff[n])})]})),!!e.titles.length&&X(y,{children:[X(`h3`,{style:`margin:18px 0 6px`,children:`Títulos`}),[...e.titles].reverse().slice(0,14).map(([e,t])=>X(`p`,{class:`sm`,children:[e,`: `,un[B[t].cat],` `,V(B[t])]}))]})]})]}),X(Z,{t:`Pontos que contam`,a:X(`span`,{class:`sm mut`,children:`18 melhores + Finals`}),children:[X(`table`,{children:[X(`thead`,{children:X(`tr`,{children:[X(`th`,{children:`Torneio`}),X(`th`,{children:`Resultado`}),X(`th`,{class:`r`,children:`Pontos`}),X(`th`,{class:`r`,children:`Cai em`})]})}),X(`tbody`,{children:a.slice(0,32).map(e=>X(`tr`,{style:i.has(e)&&e[0]<=t.W?``:`opacity:.5`,children:[X(`td`,{children:[un[B[e[1]].cat],` `,V(B[e[1]])]}),X(`td`,{children:lr(B[e[1]],e[3])}),X(`td`,{class:`r`,children:X(`b`,{children:e[2]})}),X(`td`,{class:`r sm nw`,children:e[0]>t.W?`entra ${ap(e[0])}`:ap(e[0]+52)})]}))})]}),!a.length&&X(`p`,{class:`mut`,children:`Nenhum resultado nas últimas 52 semanas.`})]}),r&&!!n.log.length&&X(Z,{t:`Partidas`,children:X(`table`,{children:X(`tbody`,{children:n.log.slice(0,40).map(e=>X(`tr`,{children:[X(`td`,{class:`sm mut nw`,children:ap(e.W)}),X(`td`,{children:[X(`b`,{class:e.won?`okc`:`bad`,children:e.won?`V`:`D`}),` `,e.name,` `,X(up,{c:e.nat})]}),X(`td`,{class:`hm sm`,children:[V(B[e.ev]),`, `,lr(B[e.ev],e.code).toLowerCase()]}),X(`td`,{class:`r nw`,children:e.score})]}))})})})]})}var n1=()=>X(t1,{p:J()}),r1=({id:e})=>{let t=K.w.players.find(t=>t.id===e);return X(rm,{onClose:()=>uf(null),children:t?X(t1,{p:t}):X(`p`,{children:`Este jogador se aposentou.`})})};oc(localStorage.getItem(`qualy-som`)!==`0`);var i1=[[`inicio`,`Início`],[`calendario`,`Calendário`],[`torneio`,`Torneio`],[`ranking`,`Ranking`],[`treino`,`Treino`],[`comissao`,`Comissão`],[`financas`,`Finanças`],[`perfil`,`Perfil`],[`ajustes`,`Ajustes`]],a1={inicio:function(){let e=K.w,t=e.user,n=J(),r=ln[is(e.W)],[i,a]=R(!1),o=t.plan[e.W]==null?null:B[t.plan[e.W]],s=r.find(t=>(t.cat===`Finals`||t.cat===`NextGen`)&&au(e,n,t)===`direto`),c=[...r].sort((e,t)=>e===s?-1:t===s?1:cg(e)-cg(t)),l=i?c:c.slice(0,7),u=n.inj>0,d=Object.entries(t.plan).map(([e,t])=>[+e,B[t]]).filter(([t])=>t>e.W).sort((e,t)=>e[0]-t[0]).slice(0,5);return X(`div`,{class:`stk`,children:[X(`div`,{class:`row sb wrap`,style:`align-items:flex-end`,children:[X(`h1`,{children:[`Semana `,is(e.W)+1]}),X(`p`,{class:`mut`,children:[ap(e.W),` de `,rs(e.W)]})]}),!t.tut&&X(`div`,{class:`note y`,children:[X(`h3`,{children:`Como funciona`}),X(`p`,{children:`A cada semana você joga um torneio, treina, descansa ou dá aulas para fazer caixa. Sem ranking, seu caminho é o quali dos M15: a partir das oitavas você soma pontos, que entram na segunda segunda-feira. Viagem longe de casa custa caro.`}),X(`button`,{class:`btn s`,style:`margin-top:10px`,onClick:()=>{t.tut=!0,ep()},children:`Entendi`})]}),e.live?X(`div`,{class:`note y row sb wrap`,children:[X(`b`,{children:[`Você está em `,V(B[e.live.ev]),`.`]}),X(`button`,{class:`btn s`,onClick:()=>lf(`torneio`),children:`Ir para o torneio`})]}):null,s&&!e.live&&!u&&X(`div`,{class:`note y row sb wrap`,children:[X(`div`,{children:[X(`h3`,{children:[`Você se classificou para `,s.cat===`Finals`?`as ATP Finals`:`as Next Gen Finals`]}),X(`p`,{children:[`Só os oito melhores da temporada jogam em `,V(s),`.`]})]}),X(`button`,{class:`btn`,onClick:()=>lg(s),children:`Jogar as Finals`})]}),X(`div`,{class:`cols`,children:[X(`div`,{class:`stk`,children:[!e.live&&X(y,{children:[u?X(`div`,{class:`note b`,children:[X(`h3`,{children:[`Lesão: `,t.injName]}),X(`p`,{children:[`Volta em `,n.inj,` semana`,n.inj>1?`s`:``,`. Sem torneios nem treino até lá.`]})]}):X(Z,{t:`Jogar um torneio`,a:X(`button`,{class:`lnk sm`,onClick:()=>lf(`calendario`),children:`Calendário completo`}),children:[o&&X(`div`,{style:`background:#e2e6dc;margin-bottom:8px;padding:0 10px 0 0`,children:X(sg,{e:o,W:e.W,act:X(`button`,{class:`btn y s`,onClick:()=>lg(o),children:`Jogar`})})}),l.filter(e=>e!==o).map(t=>{let r=au(e,n,t);return X(sg,{e:t,W:e.W,act:X(`button`,{class:`btn s`,disabled:r===`fora`,onClick:()=>lg(t),children:`Jogar`})},t.id)}),c.length>7&&X(`button`,{class:`btn o s`,style:`margin-top:12px`,onClick:()=>a(!i),children:i?`Mostrar menos`:`Ver os ${c.length} torneios da semana`})]}),X(Z,{t:u?`Recuperação`:`Ou ficar em casa`,children:X(`div`,{class:`pick`,children:u?X(`button`,{onClick:()=>ug(`rest`),children:[X(`b`,{children:`Tratar a lesão`}),X(`span`,{class:`mut sm`,children:`Avança uma semana`})]}):X(y,{children:[X(`button`,{onClick:()=>ug(`train`),children:[X(`b`,{children:`Treinar`}),X(`span`,{class:`mut sm`,children:`Evolui os focos escolhidos em Treino`})]}),X(`button`,{onClick:()=>ug(`rest`),children:[X(`b`,{children:`Descansar`}),X(`span`,{class:`mut sm`,children:`Recupera o corpo`})]}),X(`button`,{onClick:()=>ug(`teach`),children:[X(`b`,{children:`Dar aulas`}),X(`span`,{class:`mut sm`,children:`Rende US$ 620, treina pouco`})]})]})})})]}),X(Z,{t:`Campeões da semana passada`,children:[[...e.lastWeek].sort((e,t)=>dn.indexOf(B[e.ev].cat)-dn.indexOf(B[t.ev].cat)).slice(0,8).map(e=>{let t=B[e.ev],n=ig(e.champ);return X(`div`,{class:`row sb`,style:`border-bottom:1px solid var(--rule);padding:7px 0`,children:[X(`div`,{class:`row g8`,children:[X(`span`,{class:`tag S-${t.surf}`,children:t.cat===`GS`?`Slam`:t.cat}),X(`span`,{children:V(t)})]}),X(`div`,{class:`r`,children:[n?X(em,{p:n}):ag(e.champ),` `,X(`span`,{class:`mut sm hm`,children:[`d. `,ag(e.fin),` `,e.score]})]})]})}),!e.lastWeek.length&&X(`p`,{class:`mut`,children:`Nenhum torneio terminou.`})]})]}),X(`div`,{class:`stk`,children:[X(Z,{t:`Você`,children:X(`div`,{class:`row`,style:`align-items:flex-start;gap:16px`,children:[X(lp,{p:n,size:84}),X(`div`,{style:`flex:1`,children:[X(`h3`,{children:cn(n)}),X(`dl`,{class:`sm`,style:`display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin-top:6px`,children:[X(`dt`,{class:`mut`,children:`Cansaço`}),X(`dd`,{class:n.fat>45?`bad`:``,children:[X(`b`,{children:[Math.round(n.fat),`%`]}),` `,n.fat>60?`exausto, descanse`:n.fat>42?`pesado`:n.fat>22?`normal`:`inteiro`]}),X(`dt`,{class:`mut`,children:`Forma`}),X(`dd`,{children:X(`b`,{children:n.form>1.6?`Ótima`:n.form>.4?`Boa`:n.form>-.8?`Normal`:`Ruim`})}),X(`dt`,{class:`mut`,children:`Vitórias`}),X(`dd`,{children:[X(`b`,{children:n.w}),` e `,X(`b`,{children:n.l}),` derrotas`]}),X(`dt`,{class:`mut`,children:`Semana`}),X(`dd`,{children:[Y(-tu(t)),` em salários`]})]})]})]})}),!!t.offers.length&&X(`div`,{class:`note y row sb`,children:[X(`b`,{children:`Propostas de patrocínio`}),X(`button`,{class:`btn s`,onClick:()=>lf(`financas`),children:`Ver`})]}),X(Z,{t:`Notícias`,children:t.news.slice(0,7).map(e=>X(`p`,{style:`border-bottom:1px solid var(--rule);padding:7px 0`,children:[X(`span`,{class:`mut sm`,children:[ap(e.W),` `]}),X(`span`,{class:e.k===`bad`?`bad`:``,children:e.t})]}))}),!!d.length&&X(Z,{t:`Planejado`,children:d.map(([e,t])=>X(`div`,{class:`row sb`,style:`padding:6px 0;border-bottom:1px solid var(--rule)`,children:[X(`span`,{children:ap(e)}),X(`button`,{class:`lnk`,onClick:()=>uf({k:`event`,id:t.id}),children:[un[t.cat],` `,V(t)]})]}))})]})]})]})},calendario:function(){let e=K.w,t=e.user,[n,r]=R(()=>{let e=J(),t=e.pts?e.rank:9999;return t<=220?`tour`:t<=600?`ch`:`itf`}),[i,a]=R(`X`),[o,s]=R(!1),c=rt(null),l=rs(e.W),u=dg.find(e=>e[0]===n)[2];return nt(()=>{c.current?.querySelector(`[data-now]`)?.scrollIntoView({block:`start`})},[]),X(`div`,{class:`stk`,ref:c,children:[X(`h1`,{children:[`Calendário `,l]}),X(`div`,{class:`row wrap`,children:[X(dp,{label:`Categoria`,v:n,o:dg.map(e=>[e[0],e[1]]),on:r}),X(dp,{label:`Piso`,v:i,o:[[`X`,`Todos`],...tn.map(e=>[e,nn[e]])],on:a}),X(`label`,{class:`row g8`,style:`min-height:44px`,children:[X(`input`,{type:`checkbox`,checked:o,onChange:e=>s(e.currentTarget.checked),style:`width:20px;height:20px;accent-color:var(--ink)`}),`Só onde entro`]})]}),X(`div`,{children:ln.map((n,r)=>{let a=(l-2027)*52+r,s=n.filter(t=>u.includes(t.cat)&&(i===`X`||t.surf===i)&&(!o||[`direto`,`quali`].includes(au(e,J(),t)))).sort((e,t)=>dn.indexOf(e.cat)-dn.indexOf(t.cat));if(!s.length&&r!==is(e.W))return null;let c=r===is(e.W),d=r<is(e.W);return X(`section`,{class:`sec`,"data-now":c||void 0,style:`margin-bottom:22px;scroll-margin-top:8px;${d?`opacity:.55`:``}`,children:[X(`header`,{style:c?`background:var(--ball);padding-left:10px;padding-right:10px`:``,children:[X(`h2`,{children:ap(a)}),X(`span`,{class:`sm`,children:[`Semana `,r+1,c?`, agora`:``]})]}),s.map(n=>{let r=e.champs[l]?.[n.id];return X(sg,{e:n,W:a,act:d?X(`span`,{class:`sm nw`,children:r?ag(r[0]):``}):c?null:X(`button`,{class:`btn s ${t.plan[a]===n.id?`y`:`o`}`,"aria-pressed":t.plan[a]===n.id,onClick:()=>{t.plan[a]===n.id?delete t.plan[a]:t.plan[a]=n.id,ep()},children:t.plan[a]===n.id?`Planejado`:`Planejar`})},n.id)}),!s.length&&X(`p`,{class:`mut`,children:`Nenhum torneio com este filtro.`})]})})})]})},torneio:function(){let e=K.w,t=e.live,n=e.user,[r,i]=R(t?.phase===`q`?`q`:`m`);if(nt(()=>{t&&i(t.phase===`q`?`q`:`m`)},[t?.phase]),!t)return X(`div`,{class:`stk`,children:[X(`h1`,{children:`Torneio`}),X(`p`,{children:`Você não está inscrito em nenhum torneio nesta semana.`}),X(`div`,{children:X(`button`,{class:`btn`,onClick:()=>lf(`inicio`),children:`Escolher torneio`})})]});let a=B[t.ev],o=J(),s=t.pending?ig(t.pending.opp):null,c=!(e=>!!e.live?.pending)(e),l=n.log[0],u=s?n.log.filter(e=>e.opp===s.id):[];return X(`div`,{class:`stk`,children:[X(`div`,{class:`hero S-${a.surf}`,children:[X(`div`,{children:[X(`h1`,{children:V(a)}),X(`p`,{children:[nm(a)||un[a.cat],`, `,nn[a.surf].toLowerCase()]})]}),X(`p`,{children:t.pending?t.pending.label??lr(a,t.pending.code):`Encerrado para você`})]}),s&&X(Z,{t:`Próxima partida`,children:X(`div`,{class:`nar`,children:[X(`div`,{class:`vs`,children:[X(`div`,{class:`p`,children:[X(lp,{p:o,size:92}),X(`h2`,{children:cn(o)}),X(`span`,{class:`sm mut`,children:o.pts?`Nº ${o.rank}`:`Sem ranking`})]}),X(`span`,{class:`d mut`,style:`font-size:30px;padding-bottom:34px`,children:`x`}),X(`div`,{class:`p`,children:[X(lp,{p:s,size:92}),X(`h2`,{children:X(em,{p:s,full:!0})}),X(`span`,{class:`sm mut`,children:[X(up,{c:s.nat}),` `,s.pts?`Nº ${s.rank}`:`Sem ranking`]})]})]}),X(`div`,{style:`margin:16px 0`,children:X(n_,{a:o,b:s,surf:a.surf})}),!!u.length&&X(`p`,{class:`sm`,style:`margin-bottom:12px`,children:[`Confronto direto: `,u.filter(e=>e.won).length,` a `,u.filter(e=>!e.won).length,`. Último: `,u[0].won?`vitória`:`derrota`,`, `,u[0].score,`.`]}),X(`div`,{class:`row wrap`,children:[X(`button`,{class:`btn y`,style:`flex:1 1 200px;min-height:54px`,onClick:()=>{n.mode=`play`,K.match=!0,q()},children:`Jogar a partida`}),X(`button`,{class:`btn`,style:`flex:1 1 200px`,onClick:()=>{n.mode=`key`,K.match=!0,q()},children:`Só pontos decisivos`}),X(`button`,{class:`btn o`,style:`flex:1 1 200px`,onClick:()=>{n.mode=`sim`,K.match=!0,q()},children:`Simular ao vivo`})]})]})}),c&&X(`div`,{class:`note y`,children:[X(`h2`,{children:t.phase===`end`&&t.m.r[t.m.r.length-1][0]===e.me?`Campeão em ${V(a)}!`:l?.won===!1&&l.W===e.W?`Eliminado: ${l.name}, ${l.score}`:`Seu torneio terminou.`}),X(`button`,{class:`btn`,style:`margin-top:12px`,onClick:()=>ug(`train`),children:`Fechar a semana`})]}),t.kind===`rr`&&X(Z,{t:`Grupos`,children:X(`div`,{class:`cols e`,children:[0,1].map(n=>X(`table`,{children:[X(`thead`,{children:X(`tr`,{children:[X(`th`,{children:[`Grupo `,n?`B`:`A`]}),X(`th`,{class:`r`,children:`V`}),X(`th`,{class:`r`,children:`D`}),X(`th`,{class:`r`,children:`Sets`})]})}),X(`tbody`,{children:uo(t,n).map(t=>X(`tr`,{class:t.id===e.me?`me`:``,children:[X(`td`,{children:ag(t.id)}),X(`td`,{class:`r`,children:t.w}),X(`td`,{class:`r`,children:t.l}),X(`td`,{class:`r`,children:[t.sets>0?`+`:``,t.sets]})]}))})]}))})}),(t.m||t.q)&&X(Z,{t:t.kind===`rr`?`Mata-mata`:`Chave`,a:t.q&&t.m?X(dp,{label:`Fase`,v:r,o:[[`q`,`Quali`],[`m`,`Principal`]],on:i}):void 0,children:X(t_,{live:t,q:!t.m||r===`q`&&!!t.q})})]})},ranking:function(){let e=K.w,t=rs(e.W),[n,r]=R(`atp`),[i,a]=R(``),[o,s]=R(``),[c,l]=R(0),u=e.me,d=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase(),f=n===`atp`?e.players.map(e=>[e,e.pts,e.rank]):e.players.filter(e=>n===`race`||Math.floor(e.born)>=t-20).map(n=>[n,sa(n,t,e.W)]).filter(e=>e[1]>0).sort((e,t)=>t[1]-e[1]).map(([e,t],n)=>[e,t,n+1]),p=f.findIndex(e=>e[0].id===u);o&&(f=f.filter(e=>e[0].nat===o)),i&&(f=f.filter(e=>d(cn(e[0])).includes(d(i))));let m=Math.ceil(f.length/50),h=Math.min(c,Math.max(0,m-1)),g=f.slice(h*50,h*50+50);return X(`div`,{class:`stk`,children:[X(`h1`,{children:`Ranking`}),X(`div`,{class:`row wrap`,children:[X(dp,{label:`Lista`,v:n,o:[[`atp`,`Ranking ATP`],[`race`,`Corrida para Turim`],[`ng`,`Next Gen`]],on:e=>{r(e),l(0)}}),X(`input`,{type:`search`,"aria-label":`Buscar jogador`,placeholder:`Buscar jogador`,value:i,onInput:e=>{a(e.currentTarget.value),l(0)},style:`max-width:230px`}),X(`select`,{"aria-label":`País`,value:o,onChange:e=>{s(e.currentTarget.value),l(0)},style:`max-width:200px`,children:[X(`option`,{value:``,children:`Todos os países`}),[...new Set(e.players.map(e=>e.nat))].map(e=>H[e]).sort((e,t)=>e.name.localeCompare(t.name,`pt`)).map(e=>X(`option`,{value:e.code,children:e.name}))]}),p>=0&&!i&&!o&&X(`button`,{class:`btn o s`,onClick:()=>l(Math.floor(p/50)),children:`Ir até você`})]}),g.length?X(`table`,{children:[X(`thead`,{children:X(`tr`,{children:[X(`th`,{class:`r`,style:`width:46px`,children:`Nº`}),X(`th`,{class:`hm`,style:`width:44px`}),X(`th`,{style:`width:44px`}),X(`th`,{children:`Jogador`}),X(`th`,{children:`País`}),X(`th`,{class:`r hm`,children:`Idade`}),X(`th`,{class:`r hm`,children:`Títulos`}),X(`th`,{class:`r`,children:`Pontos`})]})}),X(`tbody`,{children:g.map(([t,r,i])=>{let a=t.prev-t.rank;return X(`tr`,{class:`cl ${t.id===u?`me`:``}`,onClick:()=>uf({k:`player`,id:t.id}),children:[X(`td`,{class:`r d`,style:`font-size:21px`,children:r?i:`–`}),X(`td`,{class:`hm sm ${a>0?`okc`:`bad`}`,children:n===`atp`&&r&&a?`${a>0?`+`:`−`}${Math.abs(a)}`:``}),X(`td`,{children:X(lp,{p:t,size:32})}),X(`td`,{children:X(`b`,{children:X(em,{p:t,full:!0})})}),X(`td`,{children:X(up,{c:t.nat})}),X(`td`,{class:`r hm`,children:ta(t,e.W)}),X(`td`,{class:`r hm`,children:t.titles.length||``}),X(`td`,{class:`r`,children:X(`b`,{children:rp(r)})})]})})})]}):X(`p`,{children:n===`atp`||i||o?`Nenhum jogador encontrado.`:`A corrida começa quando os primeiros torneios do ano terminarem.`}),m>1&&X(`div`,{class:`row`,children:[X(`button`,{class:`btn o s`,disabled:!h,onClick:()=>l(h-1),children:`Anterior`}),X(`span`,{children:[h+1,` de `,m]}),X(`button`,{class:`btn o s`,disabled:h>=m-1,onClick:()=>l(h+1),children:`Próxima`})]})]})},treino:function(){let e=K.w,t=e.user,n=J(),r=t.staff.coach,i=e=>{t.focus[0]!==e&&(t.focus=[e,t.focus[0]],ep())};return X(`div`,{class:`stk`,children:[X(`h1`,{children:`Treino`}),X(`p`,{children:`O primeiro foco recebe mais trabalho que o segundo. Toque em um bloco para torná-lo o principal.`}),X(`div`,{class:`cols`,children:[X(`div`,{class:`stk`,children:[X(Z,{t:`Focos da semana`,children:X(`div`,{class:`pick`,children:nl.map(e=>{let n=t.focus.indexOf(e.id);return X(`button`,{class:n>=0?`on`:``,"aria-pressed":n>=0,onClick:()=>i(e.id),children:[X(`b`,{children:e.name}),X(`span`,{class:`mut sm`,children:n===0?`Foco principal`:n===1?`Segundo foco`:e.desc})]})})})}),X(Z,{t:`Carga`,children:[X(dp,{label:`Carga`,v:String(t.load),o:[[`1`,`Leve`],[`2`,`Normal`],[`3`,`Pesada`]],on:e=>{t.load=+e,ep()}}),X(`p`,{class:`sm mut`,style:`margin-top:8px`,children:[``,`Ganha menos e quase não cansa.`,`Equilíbrio entre evolução e cansaço.`,`Evolui cerca de 30% mais, cansa muito e aumenta o risco de lesão.`][t.load]})]}),X(Z,{t:`Jogo-treino`,children:[X(`p`,{style:`margin-bottom:10px`,children:`Uma partida sem valer nada, contra alguém do seu nível, para sentir cada piso.`}),X(`div`,{class:`row wrap g8`,children:tn.map(r=>X(`button`,{class:`btn S-${r}`,style:`border-color:var(--${r})`,onClick:()=>{let i=oi(n),a=e.players.filter(t=>t.id!==e.me&&t.inj<=0&&Math.abs(oi(t)-i)<3);t.mode=`play`,K.practice={surf:r,opp:(a[Math.floor(Math.random()*a.length)]??e.players[e.players.length-1]).id},q()},children:nn[r]}))})]}),X(Z,{t:`Quem te treina`,children:r?X(y,{children:X(`div`,{class:`row`,style:`align-items:flex-start`,children:[X(lp,{p:r,size:64}),X(`div`,{children:[X(`h3`,{children:cn(r)}),X(`p`,{children:[`Nível `,r.lv,`. Prefere jogadores do tipo `,rn[r.style].toLowerCase(),`.`]}),X(`p`,{class:cl(r,n.style)>.7?`okc`:`mut`,children:cl(r,n.style)>.7?`Combina com o seu estilo: treino e bônus em jogo no máximo.`:cl(r,n.style)>.4?`Combina em parte com o seu estilo.`:`Não combina com o seu estilo: rende menos.`})]})]})}):X(`p`,{children:`Sem técnico você evolui bem devagar.`})})]}),X(Z,{t:`Atributos`,children:X(tm,{a:n.a})})]})]})},comissao:function(){let e=K.w,t=e.user,n=J(),[r,i]=R(`coach`),[a,o]=R(!1),s=t.staff[r],c=n.pts?n.rank:9999,l=n=>{t.staff[r]=n,t.market=t.market.filter(e=>e.id!==n.id),ol(e,`${cn(n)} é o novo ${dc[r].toLowerCase()} da equipe.`,`ok`),ep()};return X(`div`,{class:`stk`,children:[X(`div`,{class:`row sb wrap`,style:`align-items:flex-end`,children:[X(`h1`,{children:`Comissão`}),X(`p`,{children:[`Folha: `,X(`b`,{children:Y(tu(t))}),` por semana`]})]}),X(dp,{label:`Função`,v:r,o:Object.keys(dc).map(e=>[e,dc[e]]),on:e=>{i(e),o(!1)}}),X(`p`,{children:d_[r]}),X(Z,{t:`Na equipe`,children:s?X(u_,{s,act:a?X(`button`,{class:`btn s o bad`,onClick:()=>{delete t.staff[r],o(!1),ep()},children:`Confirmar`}):X(`button`,{class:`btn s o`,onClick:()=>o(!0),children:`Dispensar`})}):X(`p`,{class:`mut`,children:`Vaga aberta.`})}),X(Z,{t:`Disponíveis`,a:X(`span`,{class:`sm mut`,children:`Lista muda a cada 13 semanas`}),children:t.market.filter(e=>e.role===r).sort((e,t)=>e.lv-t.lv).map(e=>X(u_,{s:e,act:c<=e.minRank?X(`button`,{class:`btn s`,onClick:()=>l(e),children:`Contratar`}):X(`span`,{class:`sm mut`,children:[`Só aceita`,X(`br`,{}),`top `,e.minRank]})}))})]})},financas:function(){let e=K.w,t=e.user,n=Math.floor(e.W/52)*52,r=t.tx.filter(e=>e.W>=n),i=r.filter(e=>e.v>0).reduce((e,t)=>e+t.v,0),a=r.filter(e=>e.v<0).reduce((e,t)=>e+t.v,0);return X(`div`,{class:`stk`,children:[X(`h1`,{children:Y(t.money)}),X(`div`,{class:`row wrap`,style:`gap:26px`,children:[X(`p`,{children:[`Prêmios na carreira `,X(`b`,{children:Y(t.earned)})]}),t.loan>0&&X(`p`,{class:`bad`,children:[`Dívida `,X(`b`,{children:Y(t.loan)}),`, abatida com 30% dos prêmios`]})]}),X(`div`,{class:`cols`,children:[X(Z,{t:`Movimentações`,a:X(`span`,{class:`sm mut`,children:[`No ano: entrou `,Y(i),`, saiu `,Y(Math.abs(a))]}),children:X(`table`,{children:X(`tbody`,{children:t.tx.slice(0,60).map(e=>X(`tr`,{children:[X(`td`,{class:`sm mut nw`,children:ap(e.W)}),X(`td`,{children:e.what}),X(`td`,{class:`r nw ${e.v<0?`bad`:`okc`}`,children:X(`b`,{children:Y(e.v)})})]}))})})}),X(Z,{t:`Patrocínio`,children:[t.sponsor&&X(`p`,{style:`margin-bottom:12px`,children:[X(`b`,{children:t.sponsor.name}),` paga `,Y(t.sponsor.week),` por semana`,t.sponsor.win?` e ${Y(t.sponsor.win)} por vitória`:``,`, até `,ap(t.sponsor.until),` de `,2027+Math.floor(t.sponsor.until/52),`.`]}),t.offers.map(t=>X(`div`,{style:`border:2px solid;padding:14px;margin-bottom:12px`,children:[X(`h3`,{children:t.name}),X(`p`,{children:[Y(t.week),` por semana`,t.win?`, mais ${Y(t.win)} por vitória`:`, fixo`,`. Contrato de um ano.`]}),X(`button`,{class:`btn y s`,style:`margin-top:10px`,onClick:()=>{(function(e,t){let n=e.user;t.until=e.W+52,n.sponsor=t,n.offers=[],ol(e,`Contrato assinado com ${t.name} por um ano.`,`ok`)})(e,t),ep()},children:`Assinar`})]})),!t.sponsor&&!t.offers.length&&X(`p`,{children:`As marcas aparecem quando você entra no top 800. Depois, a cada salto no ranking.`})]})]})]})},perfil:n1,ajustes:function(){let e=K.w,t=e.user,[n,r]=R(localStorage.getItem(`qualy-som`)!==`0`);return X(`div`,{class:`stk`,children:[X(`h1`,{children:`Ajustes`}),X(Z,{t:`Dificuldade da partida jogada`,children:[X(dp,{label:`Dificuldade`,v:t.diff,o:Object.keys(ah).map(e=>[e,ah[e].name]),on:e=>{t.diff=e,ep()}}),X(`p`,{class:`sm mut`,style:`margin-top:8px`,children:[{ini:`Jogo mais lento, ajuda na precisão e marca de posicionamento no chão.`,pro:`Ritmo intermediário, com marca de posicionamento.`,elite:`Ritmo real, sem ajudas.`}[t.diff],` Só afeta partidas que você joga.`]})]}),X(Z,{t:`Som`,children:X(dp,{label:`Som`,v:n?`s`:`n`,o:[[`s`,`Ligado`],[`n`,`Desligado`]],on:e=>{let t=e===`s`;r(t),oc(t),localStorage.setItem(`qualy-som`,t?`1`:`0`)}})}),X(Z,{t:`Controles`,children:X(`table`,{children:X(`tbody`,{children:[[`Mover e mirar`,`Setas ou WASD`,`Arraste no lado esquerdo`],[`Topspin`,`J, Z ou espaço`,`Botão Topspin`],[`Reto`,`K ou X`,`Botão Reto`],[`Slice`,`L ou C`,`Botão Slice`],[`Lob`,`I ou V`,`Botão Lob`],[`Curta`,`U ou B`,`Botão Curta`],[`Pausa`,`Esc ou P`,`Botão Pausa`],[`Tela cheia`,`F`,`Instale pela tela de início`]].map(([e,t,n])=>X(`tr`,{children:[X(`td`,{children:X(`b`,{children:e})}),X(`td`,{children:t}),X(`td`,{children:n})]}))})})}),X(Z,{t:`Carreira`,children:[X(`div`,{class:`row wrap`,children:[X(`button`,{class:`btn o`,onClick:()=>function(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([JSON.stringify({qualy:1,world:e})],{type:`application/json`})),t.download=`qualy-semana-${e.W+1}.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3)}(e),children:`Exportar arquivo`}),X(`button`,{class:`btn o`,onClick:()=>document.documentElement.requestFullscreen?.().catch(()=>{}),children:`Tela cheia`}),X(`button`,{class:`btn o`,onClick:()=>{K.w=null,q()},children:`Voltar à tela inicial`})]}),X(`p`,{class:`sm mut`,style:`margin-top:8px`,children:`O jogo salva sozinho a cada partida e a cada semana.`})]})]})}};function o1(){let e=K.report,t=e.gains.map((e,t)=>[e,t]).filter(e=>e[0]>.12).sort((e,t)=>t[0]-e[0]).slice(0,5),n=()=>{K.report=null,q()};return X(rm,{modal:!0,onClose:n,children:X(`div`,{class:`stk`,style:`gap:16px`,children:[X(`h1`,{children:e.outcome?e.outcome.code===0?`Campeão!`:lr(e.ev,e.outcome.code):`Semana fechada`}),e.outcome&&e.ev&&X(`p`,{children:[un[e.ev.cat],` `,V(e.ev),`: `,X(`b`,{children:[`+`,e.outcome.pts,` pontos`]}),` e `,X(`b`,{children:Y(e.outcome.money)}),` em prêmios.`,e.champ&&e.champ!==K.w.me?` Título de ${ag(e.champ)}.`:``,e.ev.cat.startsWith(`M`)&&e.outcome.pts>0?` Pontos de ITF entram no ranking uma semana depois.`:``]}),X(`div`,{class:`row`,style:`gap:28px`,children:[X(`div`,{children:[X(`p`,{class:`sm mut`,children:`Ranking`}),X(`p`,{class:`d`,style:`font-size:44px`,children:e.to?`Nº ${e.to}`:`Sem`})]}),e.from>0&&e.to>0&&e.from!==e.to&&X(`p`,{class:`d ${e.to<e.from?`okc`:`bad`}`,style:`font-size:28px`,children:e.to<e.from?`subiu ${e.from-e.to}`:`caiu ${e.to-e.from}`}),X(`div`,{children:[X(`p`,{class:`sm mut`,children:`Pontos`}),X(`p`,{class:`d`,style:`font-size:44px`,children:rp(e.ptsTo)})]})]}),!!t.length&&X(`div`,{children:[X(`h3`,{children:`Evolução`}),t.map(([e,t])=>X(`div`,{class:`row sb`,style:`border-bottom:1px solid var(--rule);padding:4px 0`,children:[X(`span`,{children:an[t][0]}),X(`b`,{class:`okc`,children:[`+`,e.toFixed(1).replace(`.`,`,`)]})]}))]}),X(`button`,{class:`btn y w`,onClick:n,children:`Próxima semana`})]})})}(function(e,t){var n,r,i,a;G.__&&G.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=v(y,{children:[e]}),i=[],a=[],k(t,t.__k,r||d,d,t.namespaceURI,r?null:t.firstChild?h.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),j(i,t.__k,a),t.__k.props.children=null})(X(function(){{let[,e]=R(0);nt(()=>{let t=()=>e(e=>e+1);return cf.add(t),()=>{cf.delete(t)}},[])}let[e,t]=R(0),n=K.w;if(!n)return e?X(lm,{slot:e,back:()=>t(0)}):X(am,{onNew:t});e&&setTimeout(()=>t(0));let r=J(),i=n.user,a=a1[K.tab],o=[[`inicio`,`Início`],[n.live?`torneio`:`calendario`,n.live?`Torneio`:`Calendário`],[`ranking`,`Ranking`],[`treino`,`Treino`]];return X(y,{children:[X(`div`,{class:`shell`,children:[X(`nav`,{class:`nav`,"aria-label":`Principal`,children:[X(cp,{}),i1.map(([e,t])=>X(`button`,{class:`t ${K.tab===e?`on`:``}`,"aria-current":K.tab===e?`page`:void 0,onClick:()=>lf(e),children:[t,e===`torneio`&&n.live||e===`financas`&&i.offers.length?X(`span`,{class:`dot`}):null]}))]}),X(`header`,{class:`bar`,children:[X(`dl`,{children:[X(`dt`,{children:`Semana`}),X(`dd`,{children:[ap(n.W),X(`span`,{class:`dk`,children:[` `,rs(n.W)]})]})]}),X(`dl`,{children:[X(`dt`,{children:`Ranking`}),X(`dd`,{children:r.pts?rp(r.rank):`Sem`})]}),X(`dl`,{children:[X(`dt`,{children:`Pontos`}),X(`dd`,{children:rp(r.pts)})]}),X(`dl`,{children:[X(`dt`,{children:`Caixa`}),X(`dd`,{class:i.money<0?`bad`:``,children:Y(i.money)})]}),X(`span`,{class:`sp`}),X(`dl`,{class:`dk`,children:[X(`dt`,{children:`Cansaço`}),X(`dd`,{children:[Math.round(r.fat),`%`]})]})]}),X(`main`,{children:X(a,{},K.tab)}),X(`nav`,{class:`tabs`,"aria-label":`Principal`,children:[o.map(([e,t])=>X(`button`,{class:K.tab===e?`on`:``,onClick:()=>lf(e),children:t})),X(`button`,{class:o.some(e=>e[0]===K.tab)?``:`on`,onClick:()=>uf({k:`mais`}),children:`Mais`})]})]}),K.sheet?.k===`player`&&X(r1,{id:K.sheet.id},K.sheet.id),K.sheet?.k===`event`&&X(e_,{id:K.sheet.id}),K.sheet?.k===`mais`&&X(rm,{onClose:()=>uf(null),children:[X(`h1`,{children:`Menu`}),X(`div`,{style:`clear:both;padding-top:14px`,children:i1.filter(([e])=>!o.some(t=>t[0]===e)).map(([e,t])=>X(`button`,{style:`display:block;width:100%;padding:15px 0;border-bottom:1px solid var(--rule)`,class:`d`,onClick:()=>lf(e),children:X(`span`,{style:`font-size:27px`,children:t})}))})]}),K.report&&X(o1,{}),(K.match&&n.live?.pending||K.practice)&&X(l_,{}),(K.toast&&!K.match||K.saveErr)&&X(`div`,{class:`toast`,role:`status`,children:K.toast||`Não foi possível salvar. Exporte a carreira em Ajustes.`})]})},{}),document.getElementById(`app`));