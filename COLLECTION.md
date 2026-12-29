[Home](README.md) · [中文版](COLLECTION.zh-CN.md)

# The collection

**32 handpicked sources.** Each link opens the specific prompt or workflow we read. For prompts with side-by-side outputs, see the [comparisons](README.md).

Links point to fixed Git revisions. Long files open at the relevant lines. The notes are ours. Each source retains its own terms.

[Product decisions](#product) · [Research and learning](#research) · [Writing and games](#writing) · [Code](#code) · [Images and storyboards](#images) · [Agent skills](#skills)

<a id="product"></a>

## Product decisions

| Open source text | Credit | Try this |
| --- | --- | --- |
| [Find the assumption that could kill a feature](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/continuous_discovery_architect.txt) | ai-boost/awesome-prompts | Give it a business outcome and a proposed feature. Try the assumption map before picking a build. |
| [Plan a customer interview](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/ux_research_specialist.txt) | ai-boost/awesome-prompts | Bring the decision the interview will inform. Check that the questions leave room for disagreement. |
| [Find the job behind a request](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/identify_job_stories/system.md) | danielmiessler/Fabric | Feed it interview notes. Treat inferred motivations as questions to ask next. |
| [Group a messy feedback inbox](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/analyze_product_feedback/system.md) | danielmiessler/Fabric | Give it issue text and product goals. Check how repeated messages influence the ranking. |
| [Coach a sales conversation](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/analyze_sales_call/system.md) | danielmiessler/Fabric | Supply the offer and a redacted transcript. Ask which missed follow-up would change the next call. |

<a id="research"></a>

## Research and learning

| Open source text | Credit | Try this |
| --- | --- | --- |
| [Find the result that would prove you wrong](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/check_falsifiability/system.md) | danielmiessler/Fabric | Give it a claim and proposed measurement. Notice if the definition of success keeps moving. |
| [Check the claims behind an argument](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/analyze_claims/system.md) | danielmiessler/Fabric | Start with one opinion piece. Independently open any evidence it cites. |
| [Locate the disputed lines in a talk](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/extract_controversial_ideas/system.md) | danielmiessler/Fabric | Paste a transcript with speaker names. Read each quotation in context before sharing. |
| [Learn by answering questions](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/socratic_tutor.txt) | ai-boost/awesome-prompts | Give the tutor your attempted solution. See whether its next question exposes the gap. |
| [Answer from numbered sources](https://github.com/langgptai/wonderful-prompts/blob/c8e5dbd3bc01740728fd1ab8f8d4f654a17e3697/README.md?plain=1#L1870-L1885) | langgptai/wonderful-prompts | Supply numbered passages and one question. Check whether each citation supports its sentence. |
| [Generate standalone follow-ups](https://github.com/langgptai/wonderful-prompts/blob/c8e5dbd3bc01740728fd1ab8f8d4f654a17e3697/README.md?plain=1#L1887-L1899) | langgptai/wonderful-prompts | Paste a question and the answer. Copy each follow-up into a blank chat to check specificity. |
| [Critique a prompt before trying it](https://github.com/langgptai/wonderful-prompts/blob/c8e5dbd3bc01740728fd1ab8f8d4f654a17e3697/README.md?plain=1#L1119-L1136) | langgptai/wonderful-prompts | Use the rubric to spot ambiguity. Its numerical score alone cannot show whether a rewrite works. |

<a id="writing"></a>

## Writing and games

| Open source text | Credit | Try this |
| --- | --- | --- |
| [Diagnose a scene that drags](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/Creative_Writing_Coach.txt) | ai-boost/awesome-prompts | Bring one scene and its intended emotional turn. Keep the narrator’s voice intact when revising. |
| [Make a player choice matter](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/Immersive_Narrative_Designer.txt) | ai-boost/awesome-prompts | Give it a dilemma. Check what actually changes two scenes later for each choice. |
| [Balance a game’s core loop](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/game_designer.txt) | ai-boost/awesome-prompts | Bring one resource, its sources and its sinks. Ask where a player could get stuck. |
| [Write a guide a newcomer can follow](https://github.com/ai-boost/awesome-prompts/blob/87f86902a1ec3ac7072b938df78a86d9e4911d46/prompts/technical_writer.txt) | ai-boost/awesome-prompts | Provide a working example and prerequisites. Try the result in a fresh project. |

<a id="code"></a>

## Code

| Open source text | Credit | Try this |
| --- | --- | --- |
| [Read unfamiliar code](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/explain_code/system.md) | danielmiessler/Fabric | Start with one short function. Verify its explanation with a boundary input. |
| [Turn a patch into a reviewable PR](https://github.com/danielmiessler/Fabric/blob/4f51c7e8f8b838cb6eb5f9f1db9ce6e82d5f0113/data/patterns/write_pull-request/system.md) | danielmiessler/Fabric | Give it the diff and intent. Compare every test claim with the actual run log. |

<a id="images"></a>

## Images and storyboards

Selected from YouMind-OpenLab’s Nano Banana Pro collection. The linked source lines include the prompt and image references. Use material you have permission to adapt.

| Open source text | Credit | Try this |
| --- | --- | --- |
| [Draw a newsletter header](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L289-L332) | `@akirakudo_ai` | Use a portrait you may reuse. Leave breathing room for the title at mobile width. |
| [Sketch a fictional invention](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L401-L453) | `@AllaAisling` | Try a pocket-sized rain collector. Treat the annotations as decorative fiction. |
| [Turn one photo into a split poster](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L1684-L1742) | `@octopusaia` | Choose a photo with a strong outline. Compare the abstract half with the original silhouette. |
| [Illustrate a recipe on graph paper](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L2475-L2536) | `@AIGuideNote` | Start with two short recipes. Verify ingredient quantities after rendering. |
| [Storyboard a recipe in ten frames](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L2703-L2736) | `@Strength04_X` | Choose a process with a visible change at each step. Check the order panel by panel. |
| [Make a red and black zine poster](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts/blob/72dfb0a0852519b40f4555d38dc021aafa6ce7e0/README.md?plain=1#L4128-L4167) | `@HustleXR` | Try a single ordinary object. See if it still reads at thumbnail size beneath the hatching. |

<a id="skills"></a>

## Agent skills

These workflows can depend on companion files or tools. Read the instructions and check the permissions before enabling one.

| Open source text | Credit | Try this |
| --- | --- | --- |
| [Define a finish line for a coding task](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/define-goal/SKILL.md) | openai/skills | Bring the desired outcome and one failure case. Check what the agent will measure. |
| [Investigate a bug before patching it](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md) | obra/superpowers | Use a reproducible failure. Look for the first step where reality departs from expectation. |
| [Require proof before calling work done](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/verification-before-completion/SKILL.md) | obra/superpowers | Give the agent an acceptance criterion. Check for fresh evidence from the relevant run. |
| [Decide which review suggestions to apply](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/receiving-code-review/SKILL.md) | obra/superpowers | Pair the comment with the code. Ask what would break if the suggestion were applied. |
| [Read a failing GitHub Actions run](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/gh-fix-ci/SKILL.md) | openai/skills | Requires GitHub CLI access. Separate diagnosis from approval to change files. |
| [Give an interface a visual direction](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/frontend-design/SKILL.md) | anthropics/skills | Specify the audience and the single most important action. Check hierarchy at phone width. |
| [Test a document with a new reader](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/doc-coauthoring/SKILL.md) | anthropics/skills | Start with a rough draft. Check whether a fresh reader can act without private context. |
| [Test a local app through its UI](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/webapp-testing/SKILL.md) | anthropics/skills | Use a local fixture and a clear end state. This workflow assumes Playwright and a browser. |

---

[Recommend a stronger entry](CONTRIBUTING.md)
