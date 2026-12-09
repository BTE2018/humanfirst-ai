export function adapt(level, task, language = "professional") {
 const tasks={
 funding:{facts:["Compare funding amount, eligibility, total cost, repayment and application requirements.","Verify deadlines and terms directly with the funding provider."],guides:{beginner:"Start with how much money you need and whether your business earns revenue. Would you like to compare grants and loans?",intermediate:"Compare grants, microloans and conventional loans using your revenue, time in business and cash flow.",advanced:"Compare eligibility and financing structures, including debt service capacity, total cost of capital and underwriting criteria."}},
 career:{facts:["Check role requirements against your experience and verify all application instructions.","Never invent credentials or work history."],guides:{beginner:"Start by naming a job you want and three skills you already have. We can match those skills to the job.",intermediate:"Map your experience to the job description and identify evidence for each required skill.",advanced:"Create a competency matrix, identify transferable skills and prioritize verifiable achievement evidence."}},
 learning:{facts:["Check unfamiliar claims against reliable sources.","Practice explaining the concept independently after receiving assistance."],guides:{beginner:"Start with a simple explanation and an example from everyday life.",intermediate:"Connect the concept to what you already know and practice with an example.",advanced:"Explore assumptions, counterexamples and transfer to a new context."}}
 };
 const selected=tasks[task];if(!selected||!Object.hasOwn(selected.guides,level))throw new Error("Unsupported scenario");
 const styles={plain:{funding:"Compare how much money you need, whether you qualify, and what you would pay back.",career:"Compare the skills you have with the skills the job asks for.",learning:"Use a simple example and check that you can explain it yourself."},professional:{funding:"Evaluate financing options against eligibility, total costs and repayment obligations.",career:"Align documented experience with job requirements.",learning:"Connect the concept to prior knowledge and apply it independently."},technical:{funding:"Assess eligibility constraints, total cost of capital and repayment structure.",career:"Map evidence-backed competencies to role criteria and assess skill gaps.",learning:"Evaluate conceptual assumptions, evidence and transfer performance."}};
 if(!Object.hasOwn(styles,language))throw new Error("Unsupported communication style");
 return {guide:selected.guides[level],styleGuide:styles[language][task],facts:selected.facts};
}

export function inspect(text) {
 const types=[["Email address",/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi],["US phone-like number",/(?<!\d)(?:\+1[ .-]?)?(?:\(\d{3}\)|\d{3})[ .-]?\d{3}[ .-]?\d{4}(?!\d)/g],["SSN-like number",/\b\d{3}-\d{2}-\d{4}\b/g]];
 let sanitized=String(text),findings=[];for(const [label,pattern] of types){const matches=sanitized.match(pattern)||[];if(matches.length){findings.push({label,count:matches.length});sanitized=sanitized.replace(pattern,`[${label.toUpperCase()} REMOVED]`);}}return {findings,sanitized};
}

export function agency(mode, thought) {
 const options={answer:"A sensible next step is to compare at least two funding options using eligibility, cost and repayment requirements, then verify the terms with each provider.",collaborate:"Use your own knowledge first. Which funding option fits your business stage, and what evidence supports that choice? Compare your reasoning with eligibility, cost and repayment requirements.",think:"What would you need to know before choosing between a grant and a loan? Identify two criteria, then explain how you would verify them."};
 if(!Object.hasOwn(options,mode))throw new Error("Unsupported mode");
 return {response:options[mode],humanInputPresent:typeof thought==="string"&&thought.trim().length>0};
}

export function passport(p) {
 if(!["beginner","intermediate","advanced"].includes(p.level)||!["plain","professional","technical"].includes(p.language)||!["answer","collaborate","think"].includes(p.mode))throw new Error("Invalid preference");
 const privacy=p.privacy??"review";
 if(!["review","minimize"].includes(privacy))throw new Error("Invalid privacy preference");
 return {schema_version:"0.1",accessibility:{proficiency:p.level,language:p.language},trust:{share_optional_profile:false,confirm_external_actions:true,sensitive_data_handling:privacy},agency:{mode:p.mode,verification_prompts:true}};
}

export function gate({external=false,approved=false,optionalProfile=false,profileAllowed=false}={}) {
 if(external&&!approved)return {allowed:false,reason:"Explicit approval required for external action."};
 if(optionalProfile&&!profileAllowed)return {allowed:false,reason:"Optional profile sharing is disabled."};
 return {allowed:true,reason:"Policy checks passed; no provider call implemented."};
}
