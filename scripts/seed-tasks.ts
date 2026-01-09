import { createAdminClient } from '../lib/supabase/admin';

const tasks = [
  {
    day: 1,
    title: 'Craft Your Opening Hook',
    instructions: `Write a compelling opening message for a cold outreach email to a VP of Engineering at a mid-size tech company.

Your goal: Capture attention in the first sentence and create immediate relevance.

Requirements:
- Lead with a specific insight about their company or industry
- Avoid generic greetings like "I hope this email finds you well"
- Keep it under 50 words
- Make it about them, not you

Example structure:
[Specific observation] → [Why it matters] → [Brief value proposition]

Submit your opening hook below.`,
  },
  {
    day: 2,
    title: 'Handle Objections: Price Concerns',
    instructions: `A prospect says: "Your solution is too expensive. We're looking at cheaper alternatives."

Your task: Write a response that reframes the conversation from cost to value.

Requirements:
- Acknowledge their concern without being defensive
- Ask a discovery question to understand their priorities
- Provide a concrete ROI example relevant to tech sales
- Keep it conversational, not salesy
- Maximum 150 words

Focus on helping them see the true cost of not solving the problem.`,
  },
  {
    day: 3,
    title: 'Discovery Questions for Technical Buyers',
    instructions: `You're meeting with a CTO who is evaluating your developer tools platform.

Write 5 discovery questions that will help you understand:
1. Their current pain points
2. Decision-making process
3. Budget and timeline
4. Technical requirements
5. Success criteria

Requirements:
- Each question should be open-ended (not yes/no)
- Questions should build on each other logically
- Avoid leading questions that assume your solution is the answer
- Make them feel consultative, not interrogative

Format: List each question with a brief explanation of why you're asking it.`,
  },
  {
    day: 4,
    title: 'Follow-Up After No Response',
    instructions: `You sent a cold email 5 days ago. No response.

Write a follow-up email that:
- Doesn't sound desperate or pushy
- Adds new value (not just "following up")
- Gives them an easy out if they're not interested
- Creates urgency without being manipulative

Requirements:
- Reference your original message subtly
- Include a new insight, resource, or angle
- Make it easy to reply (low commitment ask)
- Keep it under 100 words

Remember: The goal is to be helpful, not annoying.`,
  },
  {
    day: 5,
    title: 'Demo Script: First 2 Minutes',
    instructions: `You're about to demo your SaaS product to a potential customer.

Write the opening 2 minutes of your demo script.

Requirements:
- Confirm their goals for the meeting
- Set expectations for what you'll cover
- Show one "wow moment" early (not just features)
- Make it interactive (ask questions)
- Keep it conversational, not scripted

Structure:
1. Welcome & agenda (30 seconds)
2. Confirm their priorities (30 seconds)
3. Quick win demo (60 seconds)

Write it as if you're speaking naturally, not reading from a slide.`,
  },
  {
    day: 6,
    title: 'Negotiation: Extend Trial Period',
    instructions: `A prospect says: "We need more time to evaluate. Can you extend the trial?"

Your response should:
- Show you're flexible and want them to succeed
- Set clear expectations (what they need to accomplish)
- Create a sense of commitment (not just free time)
- Protect your time and resources

Requirements:
- Be helpful but not a pushover
- Include specific milestones they should hit
- Suggest a check-in call during the extension
- Keep it professional and collaborative

Write your response (max 120 words).`,
  },
  {
    day: 7,
    title: 'Closing: Ask for the Business',
    instructions: `You've had multiple meetings, addressed all objections, and the prospect seems ready.

Write a closing statement that:
- Summarizes the value you've discussed
- Addresses any remaining concerns
- Asks for a clear next step (not vague "let's move forward")
- Creates a sense of urgency (but not pressure)

Requirements:
- Be direct but not pushy
- Reference specific benefits they mentioned
- Propose a specific timeline and next steps
- Give them space to think if needed

Write your closing statement (max 150 words).`,
  ],
];

async function seedTasks() {
  const supabase = createAdminClient();

  console.log('Seeding tasks...');

  for (const task of tasks) {
    const { error } = await supabase.from('tasks').upsert(task, {
      onConflict: 'day',
    });

    if (error) {
      console.error(`Error seeding task ${task.day}:`, error);
    } else {
      console.log(`✓ Seeded task ${task.day}: ${task.title}`);
    }
  }

  console.log('Done seeding tasks!');
}

seedTasks().catch(console.error);

