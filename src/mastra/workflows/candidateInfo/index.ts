import { z } from 'zod'
import * as steps from './steps'
import { createWorkflow } from '@mastra/core/workflows'

 export const candidateWorkflow = createWorkflow({
    id: "candidate-workflow",
    inputSchema: z.object({
        resumeText: z.string(),
    }),
    outputSchema: z.object({
        question: z.string(),
    })
 })

 candidateWorkflow.then(steps.gatherCandidateInfo).branch([[
    async ({inputData}) => {
        return inputData?.isTechnical;
    },
    steps.askAboutSpeciality
], [
    async ({inputData}) => {
        return !inputData?.isTechnical;
    },
    steps.askAboutRole
]])

candidateWorkflow.commit()