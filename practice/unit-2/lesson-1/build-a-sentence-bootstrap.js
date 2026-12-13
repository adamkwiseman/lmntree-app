/* Retain Part 1's existing fifteen authored items and recordings. Only parse its inert project JSON. */
(async()=>{
 const root=document.getElementById("sentence");
 try{
   const response=await fetch("./build-a-sentence-project.txt",{credentials:"same-origin"});
   if(!response.ok)throw Error("Project unavailable");
   const source=await response.text();
   if(source.length>8500000)throw Error("Invalid project");
   const startTag='<script id="project" type="application/json">', start=source.indexOf(startTag);
   const end=source.indexOf("</script>",start+startTag.length);
   if(start<0||end<start)throw Error("Invalid project");
   const project=JSON.parse(source.slice(start+startTag.length,end));
   if(project.format!=="lmn-sentence-studio"||project.items?.length!==15||project.label!=="UNIT 2 · LESSON 1")throw Error("Invalid project");
   mountSentencePlayer(root,{...project,corkboard:true,enableRecording:true,recordingTimingFeedback:true});
 }catch{
   const section=document.createElement("section"),title=document.createElement("h1"),note=document.createElement("p");
   section.className="sb-library";title.textContent="Sentence Builder unavailable";
   note.textContent="Try reopening the activity from its lesson.";section.append(title,note);root.replaceChildren(section);
 }
})();
