import { createStep } from "@mastra/core/workflows";
import { z } from "zod";
import { recruiterAgent } from "../../agents/recruiterAgent";

const zodSchemas = {
    inputSchema: z.object({
        resumeText: z.string()
    }),
    outputSchema: z.object({
        candidateName: z.string(),
        isTechnical: z.boolean(),
        specialty: z.string(),
        resumeText: z.string()
    }),
    questionSchema: z.object({
        question: z.string()
    }),
}

const executeFunction = async ({ inputData }: { inputData: { resumeText: string } }) => {
    const resumeText = inputData?.resumeText;
    const prompt = `Extract details from the resume text: "${resumeText}"`;
    const res = await recruiterAgent.generate(prompt, {
        output: z.object({
            candidateName: z.string(),
            isTechnical: z.boolean(),
            specialty: z.string(),
            resumeText: z.string(),
        }),
    });
    return res.object;
}

export const gatherCandidateInfo = createStep({
    id: "gatherCandidateInfo",
    inputSchema: zodSchemas.inputSchema,
    outputSchema: zodSchemas.outputSchema,
    execute: executeFunction,
});

export const askAboutSpeciality = createStep({
    id: "askAboutSpeciality",
    inputSchema: zodSchemas.outputSchema,
    outputSchema: zodSchemas.questionSchema,
    execute: async ({inputData}) => {
        const candidateInfo = inputData;
        const prompt = `           You are a recruiter. Given the resume below, craft a short question           for ${candidateInfo?.candidateName} about how they got into "${candidateInfo?.specialty}".           Resume: ${candidateInfo?.resumeText}         `;
        const res = await recruiterAgent.generate(prompt);
        return { question: res?.text?.trim() || "" };
    }
})

export const askAboutRole = createStep({
    id: "askAboutRole",
    inputSchema: zodSchemas.outputSchema,
    outputSchema: zodSchemas.questionSchema,
    execute: async ({inputData}) => {
        const candidateInfo = inputData;
        const prompt = `           You are a recruiter. Given the resume below, craft a short question           for ${candidateInfo?.candidateName} about their role in "${candidateInfo?.specialty}".           Resume: ${candidateInfo?.resumeText}         `;
        const res = await recruiterAgent.generate(prompt);
        return { question: res?.text?.trim() || "" };
    }
})