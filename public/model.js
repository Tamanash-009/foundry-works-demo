export const projects=[
  {id:'logistics-hall',number:'01',category:'industrial',label:'Industrial',name:'Logistics hall',image:'/assets/industrial.svg',alt:'Illustration of an industrial distribution building with metal panels and loading doors.',caption:'Metal-clad distribution facility',summary:'An imagined high-bay logistics facility with a clear arrival sequence and distinct loading interfaces.',brief:'Illustrate a modern distribution hall where office arrival, truck loading and service movement are easy to understand.',scope:['High-bay hall and weather-protected loading interfaces','Glazed reception and support zone','External circulation and service-access narrative'],considerations:['Separation of service and visitor movements','Delivery staging and access constraints','Site-specific engineering and approvals to be confirmed']},
  {id:'workplace-courtyard',number:'02',category:'commercial',label:'Commercial',name:'Workplace courtyard',image:'/assets/workplace.svg',alt:'Illustration of layered office buildings with vertical window grids and a planted courtyard.',caption:'Commercial office campus',summary:'An imagined workplace campus with two wings and a central landscaped arrival space.',brief:'Show how a commercial workplace concept can articulate public arrival, different work zones and an identifiable courtyard.',scope:['Office building envelope and entry sequence','Shared courtyard and pedestrian interface','Interior, service and landscape boundaries to be agreed'],considerations:['Occupant requirements and tenant interfaces','Phasing and existing-site access if applicable','Building systems and accessible circulation to be verified']},
  {id:'transit-support-hub',number:'03',category:'infrastructure',label:'Infrastructure',name:'Transit support hub',image:'/assets/infrastructure.svg',alt:'Illustration of a ribbed support building with a wide steel canopy and pedestrian forecourt.',caption:'Mobility support facility',summary:'An imagined support facility with a legible transport interface and covered pedestrian arrival.',brief:'Demonstrate a service-support building where the canopy, pedestrian routes and building frontage are visually distinct.',scope:['Sheltered arrival and pedestrian forecourt','Support building envelope and service interface','Illustrative phase and operations constraints'],considerations:['Operational access and continuity','Stakeholder coordination and interface boundaries','Site-specific safety and regulatory reviews']},
];
export const categories=['Industrial','Commercial','Infrastructure','Other'];
export const timelines=['Exploring options','Within 3 months','3–6 months','6–12 months','Not yet known'];
export const sites=['Site identified','Existing site / refurbishment','Site to be confirmed','Not yet known'];
export function matchingProjects(filter){
 return filter==='all'?projects:projects.filter(p=>p.category===filter);
}
export function validateBrief(raw){
 const b={category:String(raw?.category??'').trim(),objective:String(raw?.objective??'').trim(),timeline:String(raw?.timeline??'').trim(),site:String(raw?.site??'').trim(),constraints:String(raw?.constraints??'').trim()};
 const errors=[];
 if(!categories.includes(b.category))errors.push('Choose a project category.');
 if(b.objective.length<10||b.objective.length>1000)errors.push('Describe the project objective in 10–1,000 characters.');
 if(!timelines.includes(b.timeline))errors.push('Choose a timeline.');
 if(!sites.includes(b.site))errors.push('Choose a site status.');
 if(b.constraints.length>1000)errors.push('Keep constraints under 1,000 characters.');
 return {brief:b,errors};
}
const md=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]).replace(/[\\`*_#\[\]|]/g,'\\$&');
export function briefMarkdown(raw){
 const {brief:b,errors}=validateBrief(raw);if(errors.length)throw Error(errors.join(' '));
 return ['# Project inquiry draft','','**Fictional website demonstration · local draft only.**','No inquiry has been sent and no contractor is represented.','','## Project category',md(b.category),'','## Objective',md(b.objective),'','## Timeline',md(b.timeline),'','## Site status',md(b.site),'','## Constraints',md(b.constraints||'Not specified'),'','---','For personal planning only. Confirm actual scope and contact channels independently.',''].join('\n');
}
