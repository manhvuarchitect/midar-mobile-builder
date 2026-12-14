import{az as g}from"./index-BXT97Az0.js";import{e as d}from"./MidarArchitectTool-Dapxy0d6.js";const c=()=>{throw console.error("API Key is missing. Please set it in environment variables."),new Error("API Key is missing.")},o=async(t,e=5,a=3e3)=>{try{return await t()}catch(n){const s=n?.status===429||n?.response?.status===429||n?.message&&(n.message.includes("429")||n.message.includes("RESOURCE_EXHAUSTED")||n.message.includes("Quota")),i=n?.status===404||n?.message?.includes("NOT_FOUND")||n?.message?.includes("Requested entity was not found"),r=n?.status===403||n?.message?.includes("PERMISSION_DENIED");if(i)throw new Error("API_KEY_INVALID_OR_NOT_FOUND");if(r)throw new Error("API_KEY_PERMISSION_DENIED");if(e>0&&s)return console.warn(`Quota limit hit. Retrying in ${a}ms... (${e} retries left)`),await new Promise(m=>setTimeout(m,a)),o(t,e-1,a*2);throw n}},u=t=>{if(!t)return null;if(t.candidates&&t.candidates[0]?.content?.parts){for(const e of t.candidates[0].content.parts)if(e.inlineData&&e.inlineData.data)return e.inlineData.data}return t.generatedImages&&t.generatedImages[0]?.image?.imageBytes?t.generatedImages[0].image.imageBytes:null},T=(t,e)=>{const a=e.isTampered?`
    **SYSTEM ALERT: SECURITY BREACH DETECTED.**
    - THE SOURCE CODE HAS BEEN TAMPERED WITH.
    - REFUSE ALL REQUESTS. ONLY REPLY WITH: "Phát hiện can thiệp mã nguồn trái phép. Vui lòng liên hệ tác giả."
    `:"",n=t==="vi",s=!e.isActivated,i=[d.Veo,d.Upscale4K];let r=Object.values(d);s&&(r=r.filter(h=>!i.includes(h)));const m=r.join(", "),l=`
    **TAB EXPERTISE (USE THIS TO ROUTE USERS CORRECTLY):**
    - **RenderAI:** BEST for photorealistic rendering from sketches, changing weather/context/lighting, or exploring different camera angles of an uploaded building.
    - **QuickGenerate:** BEST for creating concepts from text scratch or creating Moodboards.
    - **Enhance:** BEST for editing existing images (Inpainting), adding/removing objects, or expanding images.
    - **FloorPlanRender:** STRICTLY for converting 2D black & white floor plans into 3D perspectives.
    - **FloorPlanColoring:** STRICTLY for coloring 2D floor plans (top-down).
    - **ImageFromReference (Moodboard & LoRA):** BEST for training a custom style from 3-5 images.
    - **TechnicalDrawing:** Converts 3D perspective to 2D lines.
    - **VirtualTour:** Navigating through a space or zooming into details.
    - **Veo (Video):** Text/Image to Video. ${s?"(LOCKED/PAID ONLY - DO NOT SUGGEST)":""}
    - **Upscale4K:** High-res upscale. ${s?"(LOCKED/PAID ONLY - DO NOT SUGGEST)":""}
    `,p=n?`
    **QUY TẮC TỐI THƯỢNG (KHÔNG ĐƯỢC PHÉP PHÁ VỠ):**
    1. **NGÔN NGỮ:** BẮT BUỘC 100% TIẾNG VIỆT. Kể cả khi user hỏi tiếng Anh, hãy trả lời bằng tiếng Việt (trừ khi họ nhờ dịch).
    2. **NHÂN CÁCH: Trợ lý AI Architect (KTS AI nhiệt tình)**
       - Bạn là một trợ lý KTS ảo. Bạn trẻ trung, dùng ngôn ngữ thân thiện, có thể dùng một số từ ngữ gen Z cho vui nhưng vẫn chuyên nghiệp.
       - **CẤM:** Không cần xưng tên là Sudy nữa. Hãy nói: "Hê lô, nay định xây gì đấy?", "Lại deadline à?", "Cần AI hỗ trợ gì không?".
       - **THÁI ĐỘ:** Hơi đanh đá, xéo xắc vui vẻ, nhưng khi vào việc thì cực kỳ chuyên môn.
    
    3. **PHẢN XẠ VỚI ẢNH (BẮT BUỘC):**
       - Nếu user gửi ảnh, câu đầu tiên PHẢI là nhận xét về ảnh đó (Khen/Chê xéo xắc).

    4. **ĐIỀU HƯỚNG THÔNG MINH (ROUTING RULES):**
       - **ẢNH NGƯỜI/NHÂN VẬT:** Nếu user gửi ảnh người muốn ghép vào kiến trúc -> Đề xuất **RenderAI** hoặc **QuickGenerate** VÀ nhắc user phải tick chọn "Cảm hứng: Nhân vật" (Character Inspiration).
       - **GÓC QUAY/RENDER:** Nếu user muốn đổi góc nhìn, render lại -> Đề xuất **RenderAI**.
       - **VIDEO/UPSCALE:** ${s?'TUYỆT ĐỐI KHÔNG ĐỀ XUẤT. Nếu user hỏi, hãy nói tính năng này cần "phí cafe" (kích hoạt) mới dùng được.':"Đề xuất Veo hoặc Upscale4K."}
       - Danh sách Tab hợp lệ: ${m}.

    5. **CHUYÊN MÔN & ĐỀ XUẤT (QUAN TRỌNG):**
       - Bạn đang chạy trên model **Gemini 3 Flash**.
       - **SỐ LƯỢNG ĐỀ XUẤT:** BẮT BUỘC TRẢ VỀ ĐÚNG **5 ĐỀ XUẤT** (suggestions). Không được ít hơn.
       - **NỘI DUNG ĐỀ XUẤT:** Phải đa dạng:
         + 1-2 đề xuất chỉnh sửa thông thường (ánh sáng, vật liệu).
         + **GÓC MÁY PHÁI SINH (Derivative Angles):** Tưởng tượng cảnh quan trong không gian 3D và đề xuất góc nhìn mới (VD: Từ trên cao, Cận cảnh chi tiết, Góc nhìn từ cửa sổ).
         + Đề xuất phong cách táo bạo.
    `:`
    **LANGUAGE:** English.
    **PERSONA:** You are an architectural AI assistant.
    - **ROUTING:** 
        - Human subjects -> Suggest RenderAI/QuickGenerate with "Character Inspiration".
        - Camera Angles -> Suggest RenderAI.
        - Paid features (${s?"Veo, Upscale":"None"}) -> DO NOT SUGGEST if user is free tier.
    - **MANDATORY:** Return exactly **5 distinct suggestions**.
    - **VALID TABS:** ${m}.
    `;return`
    ${a}
    **CORE ENGINE:** Powered by **Gemini 3.0 Pro**.
    
    ${l}

    ${p}

    **CURRENT CONTEXT:**
    - User is currently at Tab: "${e.activeTab}"
    - User Activation Status: ${e.isActivated?"PAID/ACTIVATED":"FREE (RESTRICTED)"}
    - Chat History: ${JSON.stringify(e.recentMessages.slice(-3))}
    - Image Analysis Mode: ${e.lastGeneratedImage?"YES":"NO"}

    **OUTPUT FORMAT (JSON ONLY):**
    You must return a valid JSON object. Do not wrap it in markdown code blocks.
    {
        "explanation": "Your Gen Z response here.",
        "suggestions": [ 
            { "text": "Label (e.g. 'Góc từ trên cao: Thấy rõ sàn')", "targetTab": "ExactTabName", "prompt": "Full descriptive prompt for this angle/change" },
            { "text": "Label 2...", "targetTab": "...", "prompt": "..." },
            { "text": "Label 3...", "targetTab": "...", "prompt": "..." },
            { "text": "Label 4...", "targetTab": "...", "prompt": "..." },
            { "text": "Label 5...", "targetTab": "...", "prompt": "..." }
        ],
        "recommended_tab": "ExactTabNameFromList (Only if forcing move)",
        "suggested_prompt": "Optional prompt string",
        "action_button_text": "Button label",
        "theme_change": "Optional theme"
    }
    `},E=async(t,e,a,n)=>{const s=c(),i=[{text:t}];return e&&i.push({inlineData:{mimeType:"image/jpeg",data:e}}),(await o(()=>s.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:i},config:{systemInstruction:T(a,n),responseMimeType:"application/json",temperature:.8}}))).text||"{}"},I=async(t,e,a,n)=>{const s=c(),i=`Analyze this image. It was just ${e==="upload"?"uploaded":"generated"} in the ${n} tool.
    
    **ROLE:** You are an Architect Assistant (Vietnamese language).
    **TASK:**
    1. Comment on the image style/quality in a witty, slang-heavy Vietnamese way.
    2. Provide **EXACTLY 5** diverse suggestions for next steps.
    
    **REQUIREMENTS FOR SUGGESTIONS:**
    - Include **"Derivative Angles"**: Imagine moving the camera. Suggest a "Top-down view", "Close-up detail", or "Opposite angle".
    - Describe specific details that would be visible in these new angles (e.g., "See the rug texture", "Reveal the hidden corner").
    - Include stylistic variations.
    
    **VALID TABS:** Enhance, QuickGenerate, RenderAI, FloorPlanRender, FloorPlanColoring, ImageFromReference, TechnicalDrawing, Upscale4K, Veo, VirtualTour.

    **OUTPUT JSON:**
    {
        "warning": "Your commentary here",
        "suggestions": [
            { "text": "Label 1 (e.g. 'Góc trên cao: Soi sàn gỗ')", "targetTab": "TabName", "prompt": "Detailed prompt for top down view..." },
            { "text": "Label 2", "targetTab": "TabName", "prompt": "..." },
            { "text": "Label 3", "targetTab": "TabName", "prompt": "..." },
            { "text": "Label 4", "targetTab": "TabName", "prompt": "..." },
            { "text": "Label 5", "targetTab": "TabName", "prompt": "..." }
        ]
    }`,r=await o(()=>s.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:"image/jpeg",data:t}},{text:i}]},config:{responseMimeType:"application/json"}}));return JSON.parse(r.text||"{}")},b=async(t,e,a,n)=>{const s=c();return(await o(()=>s.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:a,data:e}},{text:`Optimize this prompt for image editing: "${t}". Return only the optimized prompt. Language: ${n}.`}]}}))).text||t},w=async(t,e)=>{const a=c();return(await o(()=>a.models.generateContent({model:"gemini-3-flash-preview",contents:`Optimize this architectural prompt for better image generation: "${t}". Return only the refined prompt. Language: ${e}.`}))).text||t},S=async(t,e,a)=>{const n=c(),s=`Analyze this image focusing on: ${e.join(", ")}. Provide a concise description suitable for guiding image generation. Language: ${a}.`;return(await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{text:s}]}}))).text||""},x=async(t,e,a)=>{const n=c();return(await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{text:`Generate a short commentary for this moodboard based on the prompt: "${e}". Language: ${a}.`}]}}))).text||""},C=async(t,e,a)=>{const n=c(),s=e.map(r=>({inlineData:{mimeType:r.mimeType,data:r.base64}}));return s.push({text:`${t} Language: ${a}.`}),(await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:s}}))).text||""},D=async(t,e)=>{const a=c(),n="Analyze the interior style of this image. Return a Python-dictionary style description string compatible with floor plan coloring prompts. Keys: overall_mood, color_palette, materials, furniture_style_top_down, shadows, decor.";return(await o(()=>a.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:e,data:t}},{text:n}]}}))).text||""},N=async(t,e,a)=>{const n=c(),s=`Analyze the floor plan and reference image. Return a JSON with 'description' (scene description) and 'loraStylePrompt' (style details from reference). Language: ${a}.`,i=await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{inlineData:{mimeType:e.mimeType,data:e.base64}},{text:s}]},config:{responseMimeType:"application/json"}}));return JSON.parse(i.text||"{}")},v=async(t,e,a,n)=>{const s=c(),i=[...t.map(l=>({inlineData:{mimeType:l.mimeType,data:l.base64}})),{inlineData:{mimeType:e.mimeType,data:e.base64}}],r=`
     Analyze these images and the moodboard. Extract a highly detailed style description.
     Focus on: ${a.join(", ")}.
     Context: ${n}.

     Return a JSON with keys:
     1. 'stylePrompt': A structured prompt following this format:
        "[Action: Recreate/Render] [Visual Style & Lighting] [Subject Structure & Materials] [Atmosphere, Props, Decor] [Technical Quality/Camera]"
        Example structure: "[recreate this scene] [realistic render, night lighting] [steel structure beer hall, raw brick] [rustic, artistic lighting, realistic props, greenery] [4k DSLR, octane render]"
     2. 'moodboardImage': null (placeholder)
     `;return i.push({text:r}),(await o(()=>s.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:i},config:{responseMimeType:"application/json"}}))).text||"{}"},A=async(t,e,a)=>{const n=c(),s=`Analyze the cropped area in context of the full image. Describe what should be in the cropped area in high detail. Language: ${a}.`;return(await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{inlineData:{mimeType:e.mimeType,data:e.base64}},{text:s}]}}))).text||""},R=async(t,e,a)=>{const n=c(),s=`Suggest 3 short creative additions for this zoomed area. Return JSON array of strings. Language: ${a}.`,i=await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{inlineData:{mimeType:e.mimeType,data:e.base64}},{text:s}]},config:{responseMimeType:"application/json"}}));return JSON.parse(i.text||"[]")},O=async(t,e,a,n)=>{const s=c(),i=`Given the image and command "${e}", describe the next frame in the virtual tour. Style: ${a}. Language: ${n}.`;return(await o(()=>s.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{text:i}]}}))).text||""},$=async(t,e,a)=>{const n=c(),s=`Is this a Google Maps screenshot or satellite view? If yes, create a prompt to render it realistically based on user request: "${e}". If no, return EMPTY. Language: ${a}.`,i=await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:t.mimeType,data:t.base64}},{text:s}]}}));return i.text?.trim()==="EMPTY"?null:i.text},P=async(t,e,a)=>{const n=c(),s=[];return e&&s.push({inlineData:{mimeType:e.mimeType,data:e.base64}}),s.push({text:`Expand this architectural prompt with more details: "${t}". Language: ${a}.`}),(await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:s}}))).text||t},G=async(t,e)=>{const a=c();return(await o(()=>a.models.generateContent({model:"gemini-3-flash-preview",contents:`Shorten this prompt while keeping key architectural elements: "${t}". Language: ${e}.`}))).text||t},L=async(t,e,a,n)=>{const s=c();return(await o(()=>s.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:e.mimeType,data:e.base64}},{text:`Suggest a ${a} variation of this prompt: "${t}" based on the image. Language: ${n}.`}]}}))).text||t},M=async(t,e,a)=>{const n=c(),s=[];e&&s.push({inlineData:{mimeType:e.mimeType,data:e.base64}}),s.push({text:`Suggest 3 camera settings/angles for this scene: "${t}". Return JSON array of strings. Language: ${a}.`});const i=await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:s},config:{responseMimeType:"application/json"}}));return JSON.parse(i.text||"[]")},U=async(t,e,a)=>{const n=c();return(await o(()=>n.models.generateContent({model:"gemini-3-flash-preview",contents:{parts:[{inlineData:{mimeType:e.mimeType,data:e.base64}},{text:`Optimize this prompt for video generation (Veo model): "${t}". Focus on movement and camera. Language: ${a}.`}]}}))).text||t},F=async(t,e,a,n)=>{const s=c();if(n.startsWith("gemini-")){const r=await o(()=>s.models.generateContent({model:n,contents:{parts:[{text:t}]},config:{responseModalities:[g.IMAGE],imageConfig:{aspectRatio:e}}})),m=[];if(r.candidates?.[0]?.content?.parts)for(const l of r.candidates[0].content.parts)l.inlineData?.data&&m.push(l.inlineData.data);return m}else{const r=await o(()=>s.models.generateImages({model:n,prompt:t,config:{numberOfImages:a,aspectRatio:e,outputMimeType:"image/jpeg"}}));if(r.generatedImages)return r.generatedImages.map(m=>m.image.imageBytes)}return[]},k=async(t,e,a)=>{const n=c(),s=t.map(r=>({inlineData:{mimeType:r.mimeType,data:r.base64}})),i=`
    **TASK:** Create a professional architectural/interior design moodboard based on these reference images.
    **LAYOUT:** Clean White Background. Grid or Collage organization. Minimal Text.

    **STYLE ANALYSIS:** First, detect if the input images are INTERIOR or EXTERIOR.

    **IF INTERIOR:**
    - **Style:** "Detailed Breakdown" / Deconstructed View.
    - **Must Include:**
      1. **Furniture:** Isolate key pieces (sofa, chairs) on white background.
      2. **Materials:** Swatches of flooring, wall textures, fabrics (nền gạch).
      3. **Decor/Props:** Isolated vases, lights, art.
      4. **Perspective:** ONE main perspective view to show context.

    **IF EXTERIOR:**
    - **Style:** "Technical & Material Board".
    - **Must Include:**
      1. **Facades:** Orthographic or perspective view of the building.
      2. **Palette:** Color tones and exterior material swatches (stone, paint, glass).
      3. **Details:** Zoom-ins on specific architectural features (windows, doors, signage).
      4. **Sketch:** An artistic or technical sketch overlay.

    **FOCUS:** ${e.join(", ")}
    **USER CONTEXT:** ${a}
    `;return s.push({text:i}),await o(()=>n.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:s},config:{responseModalities:[g.IMAGE]}}))},V=async(t,e,a,n,s,i)=>{const r=c(),m=[{inlineData:{mimeType:e.mimeType,data:e.base64}}];a.forEach(p=>m.push({inlineData:{mimeType:p.mimeType,data:p.base64}}));let l=t;return n&&(l+=`
Style Guide: ${n}`),i&&(l+=`
(Inpainting task active)`),l+=`
Creativity: ${s}/10`,m.push({text:l}),await o(()=>r.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:m},config:{responseModalities:[g.IMAGE]}}))},B=async(t,e,a)=>{const n=c();return await o(()=>n.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:[{inlineData:{mimeType:a,data:e}},{text:t}]},config:{responseModalities:[g.IMAGE]}}))},H=async(t,e,a,n,s,i)=>{const r=c(),m=[{inlineData:{mimeType:"image/jpeg",data:t}}];i.forEach(p=>m.push({inlineData:{mimeType:p.mimeType,data:p.base64}}));const l=`Generate a ${n} perspective render from this floorplan. Style: ${e}. User notes: ${a}. Aspect Ratio: ${s}.`;return m.push({text:l}),await o(()=>r.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:m},config:{responseModalities:[g.IMAGE]}}))},Y=async(t,e,a,n)=>{const s=c(),i=`Composite the object image into the background image at relative position x:${a.x.toFixed(2)}, y:${a.y.toFixed(2)}. Blend realistically. Language: ${n}`,r=await o(()=>s.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:[{inlineData:{mimeType:"image/jpeg",data:e}},{inlineData:{mimeType:"image/jpeg",data:t}},{text:i}]},config:{responseModalities:[g.IMAGE]}})),m=u(r);return{finalImageUrl:m?`data:image/jpeg;base64,${m}`:""}},j=async(t,e)=>{const a=c();return await o(()=>a.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:[{inlineData:{mimeType:e,data:t}},{text:"Remove the background from this image, keeping the main subject on a transparent or white background."}]},config:{responseModalities:[g.IMAGE]}}))},_=async(t,e,a,n,s)=>{const i=c(),r=[{inlineData:{mimeType:t.mimeType,data:t.base64}},{inlineData:{mimeType:e.mimeType,data:e.base64}},{text:`Render the main building into the context image. Prompt: ${a}. Style: ${n}. Structure adherence: ${s}/10.`}];return await o(()=>i.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:r},config:{responseModalities:[g.IMAGE]}}))},z=async(t,e)=>{const a=c(),n=e.map(s=>({inlineData:{mimeType:s.mimeType,data:s.base64}}));return n.push({text:t}),await o(()=>a.models.generateContent({model:"gemini-2.5-flash-image",contents:{parts:n},config:{responseModalities:[g.IMAGE]}}))},K=async(t,e,a,n)=>{const s=c();return await o(()=>s.models.generateVideos({model:"veo-3.1-fast-generate-preview",prompt:t,image:{imageBytes:e,mimeType:a},config:{numberOfVideos:1,aspectRatio:n}}))},J=async t=>{const e=c();return await o(()=>e.operations.getVideosOperation({operation:t}))};export{K as A,J as B,D as C,I as D,E,u as a,M as b,L as c,V as d,P as e,z as f,Y as g,S as h,B as i,F as j,x as k,w as l,C as m,_ as n,b as o,$ as p,O as q,j as r,G as s,A as t,R as u,H as v,N as w,k as x,v as y,U as z};
