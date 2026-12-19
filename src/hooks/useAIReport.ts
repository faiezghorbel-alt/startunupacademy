import { invokeAi } from "@/lib/aiAuth";
import { useState } from "react";

interface ProjectData {
  name: string;
  description?: string;
  sector?: string;
  stage?: string;
  problem_description?: string;
  solution_description?: string;
  target_customers?: string;
  business_model?: string;
  competitors?: string[];
  differentiator?: string;
}

export const useAIReport = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateReport = async (projectId: string, stepNumber: number, projectData: ProjectData) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fnError } = await invokeAi("generate-report", {
        body: { project_id: projectId, step_number: stepNumber, project_data: projectData },
      });

      if (fnError) throw fnError;
      return data;
    } catch (err: any) {
      // No stand-in report and no invented score: the step stays without analysis until the AI answers.
      setError(err?.message || "Analyse indisponible");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { generateReport, loading, error };
};
