// Text for the skills list and the search.
// The homepage text is in index.html, project pages are in projects.js and the two studies are in study.js.
const RESUME = 'Vansh_Dalal_Resume.pdf'
const EMAIL = 'vanshdalal8110@gmail.com'

const BOOKS = ['BookMark’d', '#work/bookmarkd']
const FAQ = ['Course FAQ automation', '#work/course-faq']
const RAG = ['Retrieval for support and QA teams', '#work/enterprise-retrieval']
const CLINICAL = ['Clinical documentation delays', '#work/clinical-delays']
const LIFT = ['LiftLogger', '#work/liftlogger']
const ABSTAIN = ['Know, Then Say No', '#research/abstention']
const HALF = ['Fact Half-Life', '#research/fact-half-life']

// [skill, extra search words, where I used it, link]. No third item means it's only on the resume.
const skills = {
  'Languages': [
    ['Python', '', 'Used throughout. One example is analyzing 45M+ clinical records with Python and BigQuery.', CLINICAL],
    ['SQL', 'database query', 'Designed the search, ranking and recommendation queries for BookMark’d, and analyzed clinical records in BigQuery.', BOOKS],
    ['JavaScript', 'js frontend backend node nodejs express', 'Built the BookMark’d backend in Node.js and Express. Also used at Sigma Infosolutions.', BOOKS],
    ['Java', ''], ['C++', 'cpp']
  ],
  'LLMs and retrieval': [
    ['RAG', 'retrieval augmented generation', 'Built retrieval applications for several clients on about 5,000 vectors.', RAG],
    ['Prompt tuning', 'soft prompts finetuning fine-tuning training', 'Trained soft prompts for eight open-weight models.', ABSTAIN],
    ['Prompt engineering', 'prompting', 'Drafted FAQ answers from groups of forum posts, with a link to every source.', FAQ],
    ['Embeddings', 'semantic search minilm vectors', 'Compared seven embedding setups on hand-labeled topics and chose the smallest.', FAQ],
    ['Qdrant', 'vector database', 'Stored tickets, requirements and test cases for retrieval, kept separate for each client.', RAG],
    ['Claude API', 'anthropic llm api', 'Used in the support and QA applications at Sigma Infosolutions.', RAG],
    ['OpenAI API', 'gpt chatgpt llm api', 'GPT-5 drafts the course FAQs. Also used in a prototype that turns speech into a clinical note.', FAQ],
    ['Structured outputs', 'json schema', 'Used JSON schemas to match employees to projects from their resumes.', RAG]
  ],
  'Evaluation': [
    ['Blinded human review', 'human evaluation evals llm', 'Head TAs rated FAQs without knowing how each one was made.', FAQ],
    ['LLM-as-judge', 'llm judge evaluation evals agreement kappa', 'Checked an LLM judge against human reviewers. They agreed on 81% of labels.', HALF],
    ['Ablations', 'ablation experiments', 'Ran the ablations for a comparison of eight abstention methods.', ABSTAIN],
    ['Source attribution', 'citations references grounding hallucination evaluation', 'Checked citations by hand on four test clusters. 95% were valid.', FAQ],
    ['Precision and recall', 'metrics', 'Measured how often models refuse questions they should and shouldn’t answer.', ABSTAIN]
  ],
  'ML and data': [
    ['PyTorch', 'torch deep learning', 'Trained soft prompts for eight open-weight models from 1B to 8B parameters.', ABSTAIN],
    ['Hugging Face Transformers', 'huggingface hf open source models llama qwen olmo', 'Ran and trained Llama, Qwen and OLMo models.', ABSTAIN],
    ['PEFT', 'lora parameter efficient finetuning fine-tuning', 'Used to train soft prompts while the model weights stay frozen.', ABSTAIN],
    ['SentenceTransformers', 'sentence transformers sbert', 'Ran the embedding models that group forum posts. Also used for search at Sigma Infosolutions.', FAQ],
    ['HDBSCAN', 'clustering cluster topics', 'Grouped related forum questions into topics.', FAQ],
    ['scikit-learn', 'sklearn'],
    ['pandas', 'dataframe data cleaning', 'Cleaned the Manhattan elevator dataset.', LIFT],
    ['BigQuery', 'google cloud gcp big data warehouse', 'Analyzed 45M+ MIMIC-IV rows.', CLINICAL]
  ],
  'Engineering': [
    ['Flask', 'backend web server', 'Served the retrieval applications at Sigma Infosolutions.', RAG],
    ['REST APIs', 'api integration clickup freshdesk', 'Connected ClickUp, Freshdesk and another team’s resolution API.', RAG],
    ['Docker', 'containers deployment', 'Packaged the applications at Sigma Infosolutions so they ran the same everywhere.', RAG], ['Git', 'version control github', 'Version control for the course FAQ pipeline, Fact Half-Life, BookMark’d and my work at Sigma Infosolutions.', FAQ], ['GitHub Actions', 'ci cd'], ['PostgreSQL', 'postgres postgre database sql library management', 'The database behind BookMark’d, with 500,000 books. Also used at Sigma Infosolutions.', BOOKS], ['Selenium', 'browser automation scraping testing data migration', 'Automated moving data between websites at Sigma Infosolutions.', RAG]
  ]
}

// Everything else the search can find: [title, search words, text, [link label, link]]
const entries = [
  ['Course FAQ automation', 'ai engineer engineering evaluation llm production deployed shipped built build pipeline project edstem forum education penn students teaching cis 5210 llm app', 'Turns recurring forum questions into FAQ drafts with sources, for a course of 700+ students.', FAQ],
  ['Know, Then Say No', 'research paper project machine learning training evaluation llm evals abstention abstain refuse refusal hallucination calibration confidence uncertainty reliability reinforcement learning rlcr small models nlp penn cis 6200 research engineer ml engineer', 'Compares eight ways to teach language models to say “I don’t know”.', ABSTAIN],
  ['Fact Half-Life', 'research paper project summarization summary summarize information loss facts drift nlp penn cis 5300 evaluation llm evals research engineer gpt llama claude', 'Tracks which facts survive when an LLM keeps summarizing its own summary.', HALF],
  ['Retrieval for support and QA teams', 'rag acceltest resolvify test cases qa freshdesk clickup automation ai engineer engineering production built project multi-tenant enterprise customer support tickets chatbot search sigma infosolutions internship llm app staffing recommender recommendation', 'AccelTest drafts test cases and Resolvify answers support tickets, each using only the right client’s data.', RAG],
  ['BookMark’d', 'backend engineer software engineer full stack fullstack databases library books recommendation recommender recommendations sql postgresql react node express api login web app project course penn cis 5500 goodreads', 'A library app with 500,000 books. I built the backend, including search, logins and recommendations.', BOOKS],
  ['Clinical documentation delays', 'data scientist data science sql python analysis analytics project healthcare health medical hospital mimic datathon hackathon award big data speech voice penn', 'Measured the delay between clinical events and their records in 45M+ rows.', CLINICAL],
  ['LiftLogger', 'data scientist project closed loop feedback control elevator lift patent prediction predictor time simulation arrival vit web', 'Predicts elevator arrivals and uses the error in each one to correct itself. Patent application published in 2025.', LIFT],
  ['Head Teaching Assistant, CIS 5210', 'current currently now job teaching teach leadership lead manage mentor communication penn university experience ta exams faculty', 'Ran the course’s first in-person exams on computers and wrote up every problem and fix for faculty moving to the same platform.', ['Experience', '#experience']],
  ['AI Intern, Sigma Infosolutions', 'job internship intern industry company work experience professional ahmedabad india ai engineer', 'January to June 2025. Built retrieval applications for support and QA teams.', ['Experience', '#experience']],
  ['MSE in Data Science, Penn', 'degree masters master graduate graduation graduating graduates education university pennsylvania upenn gpa grade grades school study studying college', 'Graduating May 2027 with a 3.9/4.0 GPA so far.', ['Education', '#experience']],
  ['BTech in Computer Science, VIT', 'degree bachelors bachelor undergraduate undergrad education university vellore gpa grade grades school college india', 'Finished May 2025 with a 3.98/4.0 GPA. I worked on the landslide paper and the elevator patent application there.', ['Education', '#experience']],
  ['Coursework', 'course courses class classes coursework theory deep learning scale nlp natural language processing artificial intelligence', 'Natural Language Processing, Theory of LLMs, Deep Learning at Scale and Artificial Intelligence.', ['Education', '#experience']],
  ['Early landslide detection', 'paper publication published publications ieee aisp conference random forest classifier sensor sensors iot machine learning wireless', 'IEEE AISP 2024. I prepared the sensor features and trained the random forest classifier.', ['Published', '#published']],
  ['Elevator patent application', 'patent patents adaptive real-time services reinforcement learning published publication publications invention inventor intellectual property', 'Indian application 202541103110, under examination. I’m a co-inventor.', LIFT],
  ['What I’m looking for', 'role roles job jobs hire hiring available availability start full-time fulltime open opportunity opportunities position looking seeking when 2027 new grad interested goal goals', 'Full-time AI engineering, machine learning or data science roles starting in 2027.', ['Email me', 'mailto:' + EMAIL]],
  ['Where I’m based', 'location located based city philadelphia live where usa', 'Philadelphia.', ['Contact', '#contact']],
  ['Contact', 'contact email mail linkedin reach message call phone interview', EMAIL, ['Email me', 'mailto:' + EMAIL]],
  ['Resume', 'resume cv pdf download', 'One PDF with everything on it.', ['Open my resume', RESUME]],
  ['About me', 'about yourself background introduction intro bio summary who overview', 'I started in web development and moved towards machine learning. Now I build LLM applications and test where they fail.', ['Experience', '#experience']]
]

// Topics people ask about that this site doesn't answer.
const gaps = {
  'work authorization': 'visa sponsorship sponsor h1b opt cpt citizen citizenship authorization authorized immigration green card',
  'salary': 'salary compensation pay ctc wage expectations',
  'relocation or remote work': 'relocate relocation remote hybrid onsite office travel'
}
