import{r as i,j as e}from"./index-BXT97Az0.js";import{F as j,R as K}from"./ResizablePanels-C1jhz9uS.js";import{u as H,v as Z,w as X,T as ee,l as k,W as re,S as le,H as oe,e as P,p as ae,z as N}from"./MidarArchitectTool-Dapxy0d6.js";import{I as se}from"./ImageResult-DHn2cg28.js";import{C as ne,i as te,a as ie}from"./geminiService-Ds9ykp86.js";import{n as de}from"./index.browser-BY9c7rfI.js";import{P as ce}from"./PromptAssistant-BShM9n5z.js";import{S as me}from"./SpeechToTextButton-C5vutVjb.js";import{E as ue}from"./EmptyStateGuide-B_IGgNZc.js";import{P as pe}from"./PromptBank-BR1CxD-f.js";const ge=`
def define_style_parameters():
    # Style: Modern Minimalist, colored top-down 2D floor plan
    return {
        "overall_mood": "Clean, bright, and highly organized.",
        "color_palette": {
            "primary": "White (#FFFFFF) and light gray (#E0E0E0) for walls and large furniture.",
            "secondary": "Charcoal gray (#333333) for accents, door frames.",
            "accent": "Natural light wood tones for flooring and select furniture."
        },
        "materials": {
            "flooring": "Seamless light concrete texture or light oak wood planks.",
            "furniture_tops": "Render furniture blocks with solid colors (grays, whites) or a simple wood texture for tables.",
            "rugs": "Simple, solid color area rugs in a darker gray."
        },
        "furniture_style_top_down": {
            "sofa": "Render as a simple L-shape or rectangular block in light gray.",
            "beds": "Render as a rectangular block with two white pillows.",
            "tables": "Circular or rectangular shapes with a clean wood or white texture.",
            "chairs": "Simple circle or square shapes around tables."
        },
        "shadows": "Add very soft, subtle ambient occlusion shadows around furniture and walls to give a slight sense of depth, but maintain a 2D look.",
        "decor": "Minimal. Render a few small green circles to represent potted plants."
    }
`,fe=`
def define_style_parameters():
    # Style: Japanese (Wabi-Sabi & Zen influences), colored top-down 2D floor plan
    return {
        "overall_mood": "Serene, tranquil, minimalist, and connected to nature.",
        "color_palette": {
            "primary": "Off-white and beige for walls.",
            "secondary": "Natural wood tones (light maple, dark cedar).",
            "accent": "Dark gray or black for accents, and muted green for plants."
        },
        "materials": {
            "flooring": "Light wood planks or tatami mat texture.",
            "furniture_tops": "Low-profile furniture with natural wood grain. Futon beds are simple white rectangles.",
            "rugs": "Simple, plain rugs in natural fibers like jute or sisal, or no rugs at all."
        },
        "furniture_style_top_down": {
            "sofa": "Low, simple rectangular shapes in neutral fabrics.",
            "beds": "Render as a low platform or futon, simple white bedding.",
            "tables": "Low-to-the-ground wooden tables (chabudai).",
            "chairs": "Floor cushions (zabuton) represented as simple squares."
        },
        "shadows": "Very soft, natural ambient shadows.",
        "decor": "Minimalist decor. A single bonsai tree or ikebana flower arrangement, represented by a simple plant symbol. Shoji screen patterns on partition lines."
    }
`,he=`
def define_style_parameters():
    # Style: Neoclassical, colored top-down 2D floor plan
    return {
        "overall_mood": "Elegant, grand, and symmetrical.",
        "color_palette": {
            "primary": "Cream, beige, and soft grays for walls.",
            "secondary": "Golds, silvers, and brass for accents.",
            "accent": "Rich colors like deep blue, burgundy, or forest green for furniture."
        },
        "materials": {
            "flooring": "Polished marble with geometric patterns or dark, polished herringbone wood floors.",
            "furniture_tops": "Dark, polished wood (mahogany, walnut). Sofas and beds are rich velvet or damask textures.",
            "rugs": "Ornate, classic Persian or Aubusson rugs with intricate floral and medallion patterns."
        },
        "furniture_style_top_down": {
            "sofa": "Render as classic shapes like Chesterfield or Camelback in rich colors.",
            "beds": "Large beds with ornate headboards, represented with tufted textures.",
            "tables": "Ornate tables with carved legs, often circular or oval.",
            "chairs": "Elegant chairs with curved lines."
        },
        "shadows": "Soft shadows that emphasize the richness of textures.",
        "decor": "Symmetry is key. Wall moldings should be hinted at with subtle lines. Grand chandeliers can be represented by a central circular pattern."
    }
`,ye={modern:ge,japanese:fe,neoclassical:he},Se=({state:r,setState:s,onClear:v,onEnhance:C,onFullscreen:T,onRegenerate:S,onSendToTraining:I,onSendToTechDrawing:E,onSendToUpscale:F,onSendToVeo:R})=>{const[d,f]=i.useState(!1),[c,h]=i.useState(!1),[y,n]=i.useState(null),[_,x]=i.useState(!1),u=i.useRef(null),{t:o,language:p}=H(),{addMedia:A}=Z(),{decrementQuota:L,forceQuotaDepletion:U}=X(),m=async(l,a)=>{if(l){const t=await ae(l);s(a==="floorplan"?{...r,floorplanFile:l,floorplanUrl:t}:{...r,refImageFile:l,refImageUrl:t,selectedStylePreset:"custom",customStylePrompt:""})}else s(a==="floorplan"?{...r,floorplanFile:null,floorplanUrl:null}:{...r,refImageFile:null,refImageUrl:null,selectedStylePreset:"modern"})},D=async()=>{if(!r.refImageFile){n(o("floorPlanColoring.error.noRefImage"));return}h(!0),n(null);try{const{base64:l,mimeType:a}=await N(r.refImageFile),t=await ne(l,a);s({...r,customStylePrompt:t})}catch(l){console.error(l),n(o("training.error.analyzeFailed"))}finally{h(!1)}},z=async()=>{if(!r.floorplanFile){n(o("render.error.noImageGenerate"));return}const l=r.selectedStylePreset==="custom"?r.customStylePrompt:ye[r.selectedStylePreset];if(!l){n(o("floorPlanColoring.error.noStyle"));return}f(!0),n(null),s(a=>({...a,result:null}));try{const{base64:a,mimeType:t}=await N(r.floorplanFile),$=r.renderTopViewOnly?"The output MUST be a strictly 2D, top-down, orthographic plan view. Do not add any perspective or 3D effects.":"The output should be a top-down view with very subtle depth, like soft ambient occlusion shadows, to make it feel like a physical model.",q=`
        **TASK:** You are an AI architectural visualizer specializing in creating beautifully colored and textured 2D floor plans.
        
        **INPUT:** You will be given a simple black and white 2D floor plan.
        
        **STYLE GUIDE (CRITICAL):** You must strictly follow this Python-style dictionary to define the aesthetic. This is your primary instruction for all visual choices.
        \`\`\`python
        ${l}
        \`\`\`
        
        **ADDITIONAL USER INSTRUCTIONS:** "${r.prompt||"None"}"
        
        **UNBREAKABLE RULES:**
        1.  **PRESERVE LAYOUT:** The wall layout from the input black and white plan is absolute. DO NOT change wall positions, add rooms, or alter the core architecture.
        2.  **APPLY STYLE:** Color the floors, add furniture symbols, and apply textures exactly as described in the "STYLE GUIDE".
        3.  **PERSPECTIVE:** ${$}
        4.  **CLEAN OUTPUT:** The final image should be a clean, high-quality colored floor plan. Do not include any text, dimensions, or annotations unless they are part of the style (e.g., room labels).
      `,W=await te(q,a,t),b=ie(W);if(b){const Q={...r,floorplanFile:null,floorplanUrl:`data:${t};base64,${a}`},w={id:de(),base64:b,mimeType:"image/jpeg",generationInfo:{originTab:P.FloorPlanColoring,state:Q}};s(J=>({...J,result:w})),A(w),L(10)}else n(o("render.error.noImageInResponse"))}catch(a){console.error(a),a instanceof Error&&a.message.toLowerCase().includes("quota")?(n(o("error.apiQuotaExceeded")),U()):n(o("render.error.generateFailed"))}finally{f(!1)}},O=()=>x(!0),V=l=>{u.current&&!u.current.contains(l.relatedTarget)&&x(!1)},Y=l=>{s(a=>({...a,prompt:a.prompt?`${a.prompt} ${l}`:l}))},B=!d&&!c&&!!r.floorplanUrl&&(r.selectedStylePreset!=="custom"||!!r.customStylePrompt),g=l=>`flex-1 py-2 px-3 text-sm rounded-md transition-colors ${r.selectedStylePreset===l?"bg-blue-600 text-white shadow-md":"bg-gray-200 dark:bg-gray-700/80 hover:bg-gray-300 dark:hover:bg-gray-600"}`,G=e.jsxs("div",{className:"w-full h-full bg-gray-100/50 dark:bg-gray-800/50 rounded-lg p-4 sm:p-6 space-y-6 overflow-y-auto no-scrollbar",children:[e.jsxs("div",{className:"flex justify-between items-center",children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-white",children:o("floorPlanColoring.title")}),e.jsx("button",{onClick:v,className:"p-2 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors",title:o("render.button.clear"),children:e.jsx(ee,{className:"w-5 h-5"})})]}),e.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:o("floorPlanColoring.description")}),e.jsx("p",{className:"text-xs text-yellow-600 dark:text-yellow-400 p-2 bg-yellow-100/50 dark:bg-yellow-900/20 rounded-md border border-yellow-300/50 dark:border-yellow-700/40",children:o("floorPlanColoring.warning")}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-semibold text-gray-700 dark:text-gray-300 mb-2",children:o("floorPlanColoring.upload.floorplan")}),e.jsx(j,{id:"fp-color-upload",onFileChange:l=>m(l,"floorplan"),previewUrl:r.floorplanUrl,onClear:()=>m(null,"floorplan"),containerClassName:"h-40"})]}),e.jsxs("div",{ref:u,onBlur:V,className:"relative",children:[e.jsx("h3",{className:"text-md font-semibold text-gray-700 dark:text-gray-300 mb-2",children:o("floorPlanColoring.prompt.title")}),e.jsx(ce,{isVisible:_,currentPrompt:r.prompt,onPromptUpdate:l=>s({...r,prompt:l}),imageDataUrl:r.floorplanUrl,language:p}),e.jsxs("div",{className:"relative",children:[e.jsx("textarea",{value:r.prompt,onChange:l=>s({...r,prompt:l.target.value}),placeholder:o("floorPlanColoring.prompt.placeholder"),className:"w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-md p-2 h-20 resize-none pr-12",onFocus:O}),e.jsx("div",{className:"absolute bottom-2 right-2",children:e.jsx(me,{onTranscript:Y,language:p})})]})]}),p==="vi"&&e.jsx("div",{className:"mt-4",children:e.jsx(pe,{categories:["interior","exterior"],onSelect:l=>s({...r,prompt:l})})}),e.jsxs("div",{children:[e.jsx("h3",{className:"text-md font-semibold text-gray-700 dark:text-gray-300 mb-2",children:o("floorPlanColoring.style.title")}),e.jsxs("div",{className:"flex items-stretch gap-2",children:[e.jsxs("div",{className:"flex flex-col gap-2 flex-grow",children:[e.jsx("button",{onClick:()=>s({...r,selectedStylePreset:"modern"}),className:g("modern"),children:o("style.modern")}),e.jsx("button",{onClick:()=>s({...r,selectedStylePreset:"japanese"}),className:g("japanese"),children:o("style.japanese")}),e.jsx("button",{onClick:()=>s({...r,selectedStylePreset:"neoclassical"}),className:g("neoclassical"),children:o("style.neoclassical")})]}),e.jsxs("div",{className:"flex items-center",children:[e.jsx("div",{className:"h-full w-px bg-gray-300 dark:bg-gray-600 mx-2"}),e.jsx("span",{className:"text-xs text-gray-500",children:o("floorPlanColoring.style.or")}),e.jsx("div",{className:"h-full w-px bg-gray-300 dark:bg-gray-600 mx-2"})]}),e.jsxs("div",{className:"flex-grow flex flex-col gap-2",children:[e.jsx(j,{id:"fp-color-ref-upload",onFileChange:l=>m(l,"ref"),previewUrl:r.refImageUrl,onClear:()=>m(null,"ref"),containerClassName:"flex-grow"}),e.jsxs("button",{onClick:D,disabled:c||!r.refImageFile,className:"w-full text-sm bg-indigo-600 text-white font-bold py-2 px-2 rounded-md hover:bg-indigo-700 disabled:bg-gray-500 transition-colors flex items-center justify-center space-x-2",children:[c?e.jsx(k,{className:"w-4 h-4"}):e.jsx(re,{className:"w-4 h-4"}),e.jsx("span",{children:o(c?"render.button.analyzing":"floorPlanColoring.style.analyze")})]})]})]}),r.selectedStylePreset==="custom"&&r.customStylePrompt&&e.jsx("p",{className:"text-xs text-green-600 dark:text-green-400 px-1 pt-1",children:o("floorPlanColoring.style.analyzed")})]}),e.jsxs("div",{className:"border-t border-gray-300 dark:border-gray-700 pt-4 space-y-2",children:[e.jsxs("label",{className:"flex items-center space-x-2 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:r.renderTopViewOnly,onChange:l=>s({...r,renderTopViewOnly:l.target.checked}),className:"form-checkbox h-4 w-4 text-blue-600 bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"}),e.jsx("span",{className:"text-sm font-medium text-gray-700 dark:text-gray-300",children:o("floorPlanColoring.options.renderTopViewOnly.label")})]}),e.jsx("p",{className:"text-xs text-gray-500 px-1",children:o("floorPlanColoring.options.renderTopViewOnly.hint")})]}),e.jsxs("button",{onClick:z,disabled:!B,className:"w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-500 flex items-center justify-center space-x-2",children:[d?e.jsx(k,{className:"w-5 h-5"}):e.jsx(le,{className:"w-5 h-5"}),e.jsx("span",{children:o(d?"render.button.generating":"render.button.generate")})]})]}),M=e.jsx("div",{className:"w-full h-full bg-gray-100/20 dark:bg-gray-800/20 rounded-lg p-4 sm:p-6 overflow-y-auto no-scrollbar flex items-center justify-center",children:d?e.jsx(oe,{text:o("render.status.generating")}):y?e.jsx("div",{className:"bg-red-100 dark:bg-red-900/50 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-300 p-4 rounded-md",children:y}):r.result?e.jsx("div",{className:"w-full max-w-2xl mx-auto",children:e.jsx(se,{result:r.result,onFullscreen:()=>T([r.result],0),onRegenerate:S,onSendToEnhance:C,onSendToTraining:I,onSendToTechDrawing:E,onSendToUpscale:F,onSendToVeo:R})}):e.jsx(ue,{tabType:P.FloorPlanColoring})});return e.jsx("div",{className:"w-full h-full",children:e.jsx(K,{leftPanel:G,rightPanel:M})})};export{Se as default};
