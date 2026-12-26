import{r as i,j as e}from"./index-B4qqOgWv.js";import{u as xe,z as ie,ad as be,X as oe,P as ye,ae as ve}from"./MidarArchitectTool-CXdsJPK9.js";import{S as we}from"./SpeechToTextButton-C5vutVjb.js";import{D as ke,E as je}from"./geminiService-DaEi-hNF.js";import{n as x}from"./index.browser-BY9c7rfI.js";const J=({state:c,size:s="large"})=>{const w=i.useRef(null);return i.useEffect(()=>{const u=w.current;u&&(u.classList.add("appear"),u.classList.remove("thinking","talking"),(c==="thinking"||c==="talking")&&u.classList.add(c))},[c]),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        :root {
            --cat-bg-color: #f7fafc;
            --cat-fill-color: #1A202C;
            --cat-outline-color: #1A202C; /* For pupils */
            --cat-think-glow: rgba(59, 130, 246, 0.7);
            --cat-talk-color: #f56565;
        }

        .dark {
            --cat-bg-color: #2D3748;
            --cat-fill-color: #1A202C; /* Cat remains black */
            --cat-outline-color: #E2E8F0; /* Outline and pupils become light */
            --cat-think-glow: rgba(59, 130, 246, 0.6);
            --cat-talk-color: #f87171;
        }

        .cat-bot-icon-container {
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            position: relative;
        }

        .cat-silhouette-wrapper {
            transition: filter 0.3s ease;
            filter: none;
        }
        .dark .cat-silhouette-wrapper {
            filter: drop-shadow(1.5px 0 0 var(--cat-outline-color))
                    drop-shadow(-1.5px 0 0 var(--cat-outline-color))
                    drop-shadow(0 1.5px 0 var(--cat-outline-color))
                    drop-shadow(0 -1.5px 0 var(--cat-outline-color));
        }

        .ai-head {
            background-color: var(--cat-fill-color);
            border-radius: 50%;
            position: relative;
            transform: scale(1);
            transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .ear {
            background-color: var(--cat-fill-color);
            position: absolute;
            clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
            transition: transform 0.3s ease-in-out;
        }
        
        .eye {
            background-color: var(--cat-bg-color);
            position: absolute; border-radius: 50%;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex; justify-content: center; align-items: center;
            overflow: hidden;
        }
        .eye::after {
            content: '';
            background-color: var(--cat-outline-color);
            border-radius: 2px;
            transition: all 0.3s ease;
        }
        
        .mouth-wave {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            opacity: 0;
            transition: opacity 0.2s ease;
            overflow: visible;
        }
        .mouth-wave path { stroke: var(--cat-talk-color); stroke-linecap: round; fill: none; }

        /* Animations */
        .ai-head.appear {
            animation: cat-idle-float 3s infinite ease-in-out;
        }
        @keyframes cat-idle-float { 50% { transform: translateY(-3px); } }
        
        .ai-head.thinking {
            animation-name: cat-idle-float, cat-think-glow;
            animation-duration: 3s, 2s;
            animation-iteration-count: infinite, infinite;
        }
        
        .ai-head.thinking .ear.left { transform: rotate(-5deg); }
        .ai-head.thinking .ear.right { transform: rotate(5deg); }
        
        @keyframes cat-think-glow { 50% { box-shadow: 0 0 15px 3px var(--cat-think-glow); } }
        
        .ai-head.talking { animation: cat-talk-bob 0.5s infinite ease-in-out; }
        .ai-head.talking .eye { transform: scale(1.05); }
        .ai-head.talking .mouth-wave { opacity: 1; }
        .ai-head.talking .mouth-wave path { animation: cat-mouth-wave-anim 0.5s infinite ease-in-out; }
        
        @keyframes cat-talk-bob { 50% { transform: translateY(-4px) scale(1.02); } }
        
        /* Large Size (for 48px container) */
        .size-large .ai-head { width: 40px; height: 40px; }
        .size-large .ear { width: 18.5px; height: 24px; top: -8.5px; }
        .size-large .ear.left { left: 2.2px; transform: rotate(-18deg); transform-origin: bottom left; }
        .size-large .ear.right { right: 2.2px; transform: rotate(18deg); transform-origin: bottom right; }
        .size-large .eye { width: 9px; height: 9px; top: 13px; }
        .size-large .eye.left { left: 6.8px; } .size-large .eye.right { right: 6.8px; }
        .size-large .eye::after { width: 1.1px; height: 70%; }
        .size-large .mouth-wave { bottom: 5.1px; width: 11.4px; height: 5.7px; }
        .size-large .mouth-wave path { stroke-width: 1.1; }
        .size-large.ai-head.thinking .eye { height: 1.1px; top: 17px; }
        .size-large.ai-head.thinking .eye::after { height: 100%; width: 80%; }
        @keyframes cat-mouth-wave-anim {
            0%, 100% { d: path("M 0 2.8 Q 2.8 4.2 5.7 2.8 T 11.4 2.8"); }
            50% { d: path("M 0 2.8 Q 2.8 0 5.7 2.8 T 11.4 2.8"); }
        }

        /* Small Size (for 28px container) */
        .size-small .ai-head { width: 22px; height: 22px; }
        .size-small .ear { width: 10px; height: 13px; top: -5px; }
        .size-small .ear.left { left: 1.2px; transform: rotate(-18deg); transform-origin: bottom left; }
        .size-small .ear.right { right: 1.2px; transform: rotate(18deg); transform-origin: bottom right; }
        .size-small .eye { width: 5px; height: 5px; top: 7px; }
        .size-small .eye.left { left: 3.8px; } .size-small .eye.right { right: 3.8px; }
        .size-small .eye::after { width: 1px; height: 70%; }
        .size-small .mouth-wave { bottom: 2.8px; width: 6.2px; height: 3.1px; }
        .size-small .mouth-wave path { stroke-width: 1; }
        .size-small.ai-head.thinking .eye { height: 1px; top: 9.5px; }
        .size-small.ai-head.thinking .eye::after { height: 100%; width: 80%; }
        @keyframes cat-mouth-wave-anim {
            0%, 100% { d: path("M 0 1.5 Q 1.5 2.5 3.1 1.5 T 6.2 1.5"); }
            50% { d: path("M 0 1.5 Q 1.5 0 3.1 1.5 T 6.2 1.5"); }
        }
    `}),e.jsx("div",{className:`cat-bot-icon-container size-${s}`,children:e.jsx("div",{className:"cat-silhouette-wrapper",children:e.jsxs("div",{className:`ai-head appear size-${s} ${c}`,ref:w,children:[e.jsx("div",{className:"ear left"}),e.jsx("div",{className:"ear right"}),e.jsx("div",{className:"eye left"}),e.jsx("div",{className:"eye right"}),e.jsx("svg",{className:"mouth-wave",viewBox:s==="large"?"0 0 11.4 5.7":"0 0 6.2 3.1",children:e.jsx("path",{d:s==="large"?"M 0 2.8 Q 2.8 4.2 5.7 2.8 T 11.4 2.8":"M 0 1.5 Q 1.5 2.5 3.1 1.5 T 6.2 1.5"})})]})})})]})},Ne=()=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"w-2 h-2 bg-gray-500 rounded-full animate-pulse"}),e.jsx("div",{className:"w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.2s]"}),e.jsx("div",{className:"w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:0.4s]"})]}),Ie=({message:c,isLastBotMessage:s,onTyping:w,onTypingStart:R,onTypingEnd:u})=>{const[_,f]=i.useState(""),b=c.text,A=i.useRef(!0);return i.useEffect(()=>{if(s&&!c.isLoadingMore)if(A.current){A.current=!1,R?.(),f("");let j=0;const I=setInterval(()=>{j<b.length?(f(b.substring(0,j+1)),w(),j++):(clearInterval(I),u?.())},30);return()=>{clearInterval(I),u?.()}}else f(b);else f(b)},[b,s,c.isLoadingMore,w,R,u]),e.jsx("p",{className:"text-sm whitespace-pre-wrap",children:_})},Te=({messages:c,setMessages:s,onAction:w,onOpenDonationModal:R,initialFile:u,onInitialFileConsumed:_,proactiveImage:f,onProactiveImageConsumed:b,onApplySuggestion:A,activeTab:j,chatContext:I,setTheme:T,isSnoozed:E,setIsSnoozed:q,onSnooze:se,snoozeCount:L,isMobile:Ce,isTampered:m,onBeforeClose:U})=>{const{t:g,language:y}=xe(),[$,B]=i.useState(!0),[C,F]=i.useState(!0),[P,H]=i.useState(""),[N,S]=i.useState(null),[v,z]=i.useState(null),[W,O]=i.useState(!1),[le,G]=i.useState(!1),[ne,M]=i.useState(!1),Z=i.useRef(null),ee=i.useRef(!1),te=i.useRef(null),K=i.useCallback(()=>{Z.current?.scrollIntoView({behavior:"smooth"})},[]),Q=i.useCallback(()=>{U&&U()||m||(B(!1),M(!1),setTimeout(()=>{F(!1)},300))},[m,U]),V=i.useCallback(()=>{C||(M(!1),q(!1),F(!0),setTimeout(()=>B(!0),10))},[C,q]);i.useEffect(()=>{m&&(F(!0),B(!0))},[m]),i.useEffect(()=>{if(!(c.length>0)&&!ee.current&&!E){M(!0);let r=g("chatbot.welcomeProactive");try{if(r==="chatbot.welcomeProactive")throw new Error("Translation missing");const l=JSON.parse(r);if(typeof l=="object"&&l!==null&&!Array.isArray(l)){const n=new Date,a=n.getHours(),h=n.toLocaleTimeString(y==="vi"?"vi-VN":"en-US",{hour:"2-digit",minute:"2-digit"});let d;a>=5&&a<12?d="morning":a>=12&&a<18?d="afternoon":a>=18&&a<23?d="evening":d="night";const o=l[d];if(Array.isArray(o)&&o.length>0)r=o[Math.floor(Math.random()*o.length)];else{const p=Object.values(l).flat();p.length>0&&(r=p[Math.floor(Math.random()*p.length)])}r=r.replace("{{time}}",h)}else Array.isArray(l)&&l.length>0&&(r=l[Math.floor(Math.random()*l.length)])}catch{r=y==="vi"?"Xin chào! Trợ lý AI Architect sẵn sàng hỗ trợ bạn. Bạn cần giúp gì nào?":"Hello! Architect AI Assistant here. Ready to help you today?"}s([{id:x(),sender:"bot",text:r}]),ee.current=!0}},[c.length,s,g,E,y]),i.useEffect(()=>{E&&!m&&Q()},[E,m,Q]),i.useEffect(()=>{C&&K()},[c,C,K]),i.useEffect(()=>{u&&(S(u),z(URL.createObjectURL(u)),V(),_())},[u,_,V]);const ae=i.useCallback(async(t,r,l)=>{O(!0);const n=x();s(a=>[...a,{id:n,sender:"bot",text:"",isLoadingMore:!0}]);try{const a=await ie(t),{warning:h,suggestions:d,theme_change:o}=await ke(a.base64,r,y,l);o&&T(o);const p={id:x(),sender:"bot",text:h||`Đây là một vài ý tưởng sáng tạo cho bức ảnh ${r==="upload"?"bạn vừa tải lên":"vừa được tạo ra"}:`,suggestions:d.map(k=>({text:k.text,targetTab:k.targetTab,prompt:k.prompt||void 0})),proactiveContext:{imageFile:t,trigger:r,sourceTab:l}};s(k=>k.filter(D=>D.id!==n).concat(p))}catch(a){!a.message?.includes("429")&&!a.message?.includes("RESOURCE_EXHAUSTED")&&console.error("Proactive suggestion failed:",a),s(h=>h.filter(d=>d.id!==n))}finally{O(!1)}},[s,y,T]);i.useEffect(()=>{f&&($||M(!0),ae(f.file,f.trigger,f.sourceTab),b())},[f,b,ae,$]);const re=i.useCallback(async()=>{const t=P.trim();if(!t&&!N)return;const r={id:x(),sender:"user",text:t,imageFile:N||void 0,imagePreview:v||void 0},l=x(),n={id:l,sender:"bot",text:"",isLoadingMore:!0};s(a=>[...a,r,n]),H(""),S(null),v&&(URL.revokeObjectURL(v),z(null)),O(!0);try{const a=N?await ie(N):null,h={...I,activeTab:j},d=await je(t,a?a.base64:null,y,h),o=JSON.parse(d);o.theme_change&&T(o.theme_change);const p={id:x(),sender:"bot",text:o.explanation,botAction:o.recommended_tab?{tab:o.recommended_tab,prompt:o.suggested_prompt,buttonText:o.action_button_text||"Thử ngay"}:void 0,suggestedPrompt:o.recommended_tab?o.suggested_prompt:void 0,suggestions:o.suggestions};s(k=>k.map(D=>D.id===l?p:D))}catch(a){console.error(a);let h=g("chatbot.error");(a.message==="API_KEY_INVALID_OR_NOT_FOUND"||a.message==="API_KEY_PERMISSION_DENIED")&&(h="Rất tiếc, Khóa API của bạn không hợp lệ hoặc không có quyền truy cập. Vui lòng kiểm tra lại hoặc kết nối lại Khóa API mới trong phần cài đặt (nút Kết nối API ở trên đầu trang).");const d={id:x(),sender:"bot",text:h};s(o=>o.map(p=>p.id===l?d:p))}finally{O(!1);const a=parseInt(localStorage.getItem("sudy_message_count")||"0")+1;localStorage.setItem("sudy_message_count",a.toString()),setTimeout(()=>{const h=localStorage.getItem("sudy_zalo_dismissed")==="true",d=localStorage.getItem("sudy_donate_dismissed")==="true";a>=5&&a%10===5&&!h&&s(o=>[...o,{id:x(),sender:"bot",text:g("chatbot.zaloReminder"),suggestions:[{text:g("chatbot.zaloConfirm")}]}]),a>=10&&a%10===0&&!d&&s(o=>[...o,{id:x(),sender:"bot",text:g("chatbot.donateReminder"),suggestions:[{text:g("chatbot.donateConfirm")}]}])},1500)}},[P,N,v,s,y,g,I,j,T]),ce=(t,r)=>{t.text===g("chatbot.zaloConfirm")?(localStorage.setItem("sudy_zalo_dismissed","true"),s(l=>l.filter(n=>n.id!==r.id))):t.text===g("chatbot.donateConfirm")?(localStorage.setItem("sudy_donate_dismissed","true"),s(l=>l.filter(n=>n.id!==r.id))):A(t,r)},de=t=>{H(r=>r?`${r} ${t}`:t)},X=()=>{v&&URL.revokeObjectURL(v),S(null),z(null)},he=()=>te.current?.click(),ue=t=>{if(t.target.files&&t.target.files[0]){X();const r=t.target.files[0];S(r),z(URL.createObjectURL(r))}t.target&&(t.target.value="")},ge=t=>{if(t.clipboardData.files.length>0){const r=t.clipboardData.files[0];r.type.startsWith("image/")&&(X(),S(r),z(URL.createObjectURL(r)))}},fe=i.useCallback(()=>G(!0),[]),me=i.useCallback(()=>G(!1),[]);let Y="idle";if(W?Y="thinking":le&&(Y="talking"),!C&&!m)return e.jsxs("button",{onClick:V,className:"relative w-16 h-16 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-blue-700 p-2",children:[e.jsx(J,{state:"idle",size:"large"}),ne&&e.jsx("span",{className:"absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-gray-800"})]});const pe=$?"chatbot-enter-active":"chatbot-leave-active";return e.jsxs("div",{className:`relative w-[380px] h-[600px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl flex flex-col border border-gray-200 dark:border-gray-700 z-40 ${pe}`,style:{transformOrigin:"bottom right"},children:[e.jsxs("header",{className:"flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"w-12 h-12 flex-shrink-0",children:e.jsx(J,{state:Y,size:"large"})}),e.jsx("h3",{className:"font-bold text-lg",children:g("chatbot.title")})]}),e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsxs("button",{onClick:()=>{m||se()},disabled:L>=10||m,className:"p-1.5 rounded-full text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed relative group",title:`Tạm ẩn (${10-L} lần còn lại)`,children:[e.jsx(be,{className:"w-6 h-6"}),L<10&&e.jsx("span",{className:"absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center",children:10-L})]}),e.jsx("button",{onClick:Q,disabled:m,className:"p-1 rounded-full text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed",children:e.jsx(oe,{className:"w-6 h-6"})})]})]}),e.jsxs("div",{className:"flex-1 overflow-y-auto p-4 space-y-4",children:[c.map((t,r)=>{const n=r===c.length-1&&t.sender==="bot";return e.jsxs("div",{className:`flex gap-3 ${t.sender==="bot"?"justify-start":"justify-end"}`,children:[t.sender==="bot"&&e.jsx("div",{className:"w-7 h-7 flex-shrink-0 mt-1",children:e.jsx(J,{state:"idle",size:"small"})}),e.jsxs("div",{className:`max-w-xs rounded-2xl px-4 py-2 ${t.sender==="bot"?"bg-gray-100 dark:bg-gray-700 rounded-tl-none":"bg-blue-500 text-white rounded-br-none"}`,children:[t.isLoadingMore?e.jsx(Ne,{}):t.sender==="bot"?e.jsx(Ie,{message:t,isLastBotMessage:n,onTyping:K,onTypingStart:n?fe:void 0,onTypingEnd:n?me:void 0}):e.jsx("p",{className:"text-sm whitespace-pre-wrap",children:t.text}),t.imagePreview&&e.jsx("img",{src:t.imagePreview,alt:"preview",className:"mt-2 rounded-lg max-h-40"}),t.botAction&&e.jsx("button",{onClick:()=>w(t.botAction.tab,{prompt:t.botAction?.prompt||""},t.imageFile||(t.proactiveContext?t.proactiveContext.imageFile:null)),className:"mt-2 w-full text-sm bg-blue-600 text-white font-semibold py-2 px-3 rounded-lg hover:bg-blue-700 transition-colors",children:t.botAction.buttonText}),t.suggestions&&e.jsx("div",{className:"mt-3 pt-2 border-t border-gray-200 dark:border-gray-600 space-y-2",children:t.suggestions.map((a,h)=>e.jsxs("button",{onClick:()=>ce(a,t),className:"w-full text-left text-xs p-2 rounded-md bg-blue-100/50 dark:bg-blue-900/40 hover:bg-blue-200/50 dark:hover:bg-blue-800/50 text-blue-800 dark:text-blue-200 transition-colors",children:["→ ",a.text]},h))})]})]},t.id)}),e.jsx("div",{ref:Z})]}),e.jsxs("footer",{className:"p-3 border-t border-gray-200 dark:border-gray-700",children:[v&&e.jsxs("div",{className:"relative w-20 h-20 mb-2",children:[e.jsx("img",{src:v,alt:"upload preview",className:"w-full h-full object-cover rounded-md"}),e.jsx("button",{onClick:X,className:"absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5",children:e.jsx(oe,{className:"w-3 h-3"})})]}),e.jsxs("div",{className:"relative",children:[e.jsx("input",{type:"file",ref:te,onChange:ue,className:"hidden",accept:"image/*"}),e.jsx("textarea",{value:P,onChange:t=>H(t.target.value),onPaste:ge,onKeyDown:t=>{t.key==="Enter"&&!t.shiftKey&&(t.preventDefault(),re())},placeholder:g("chatbot.placeholder"),className:"w-full bg-gray-100 dark:bg-gray-700 border-none rounded-xl p-3 pr-28 text-sm resize-none focus:ring-2 focus:ring-blue-500",rows:1,style:{maxHeight:"80px"}}),e.jsxs("div",{className:"absolute right-2 top-1/2 -translate-y-1/2 flex items-center",children:[e.jsx("button",{onClick:he,className:"p-2 text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400",children:e.jsx(ye,{className:"w-5 h-5"})}),e.jsx(we,{onTranscript:de,language:y}),e.jsx("button",{onClick:re,disabled:W||!P&&!N,className:"p-2 text-white bg-blue-600 rounded-full disabled:bg-gray-400 dark:disabled:bg-gray-600",children:e.jsx(ve,{className:"w-5 h-5"})})]})]})]})]})};export{Te as Chatbot};
