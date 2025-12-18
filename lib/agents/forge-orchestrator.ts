import { architectAgent, ArchitectOutput } from './architect-agent';
import { copywriterAgent, CopywriterOutput } from './copywriter-agent';
import { visualAgent, VisualOutput } from './visual-agent';
import { integrationAgent, IntegrationOutput } from './integration-agent';

export interface ForgeOutput {
  architecture: ArchitectOutput;
  content: CopywriterOutput;
  design: VisualOutput;
  integrations: IntegrationOutput;
}

export async function forgeOrchestrator(userInput: string): Promise<ForgeOutput> {
  // Phase 1: Architecture
  const architecture = await architectAgent({ userInput });

  // Phase 2: Parallel execution of dependent agents
  const [content, design, integrations] = await Promise.all([
    copywriterAgent(architecture),
    visualAgent(architecture),
    integrationAgent(architecture)
  ]);

  return {
    architecture,
    content,
    design,
    integrations
  };
}
