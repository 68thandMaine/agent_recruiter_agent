import { Mastra } from "@mastra/core";
import { candidateWorkflow} from "./workflows/candidateInfo";

const mastra = new Mastra({
    workflows: {
        candidateWorkflow
    }
});

(async () => {
    const run = await mastra.getWorkflow("candidateWorkflow").createRunAsync();
    console.log("Run", run);
    const runResult = await run.start({
        inputData: {
            resumeText: "simulated resume text",
        }
        
    })
    console.log("Run Result", runResult);
})();

candidateWorkflow.commit();