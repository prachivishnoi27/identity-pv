// Each row contains a label, title, optional description and optional URL.
const profile = {
  name: "Prachi Vishnoi",
  role: "Software Engineer · Distributed Systems & AI",
  intro: "I’m a Software Development Engineer II on the Amazon Returns Experience team. I’ve built distributed systems on AWS for checkout, payments and lending. I also build AI agents for incident response and evaluate coding agents for reliability.",
  availability: "I’m looking for opportunities worldwide. In India, I’m open to roles in Delhi NCR, Pune and Hyderabad. I’ll need visa sponsorship to work outside India.",
  sections: [
    { id: "work", title: "Experience", nav: "Work", rows: [
      ["Dec 2024 – Present", "Software Development Engineer II", "Amazon · Gurugram — I’m on the Amazon Returns Experience team. Previously, I sped up checkout eligibility checks, isolated lender outages and built a repayment history dashboard. I also built agents to schedule partner downtime and investigate deployment issues."],
      ["Jul 2022 – Nov 2024", "Software Development Engineer I", "Amazon · Gurugram — I integrated lenders into Amazon’s personal loans platform and reduced customer wait times by processing lender requests in the background. I also built AWS workflows for large-scale data backfills and real-time reporting."],
      ["Jan 2022 – Jun 2022", "Software Development Engineer Intern", "Amazon · Bengaluru — I built a React and TypeScript dashboard to help customer service teams troubleshoot issues. I developed and tested the supporting APIs using API Gateway, Lambda and DynamoDB."]
    ] },
    { id: "expertise", title: "Expertise", rows: [
      ["Architecture", "Distributed systems", "Event-driven services, asynchronous workflows, capacity planning and fault isolation"],
      ["AI", "AI agents and evaluation", "Building agents with Amazon Bedrock and retrieval-augmented generation. Evaluating coding agents by tracing their actions, identifying failures and verifying fixes."],
      ["Backend", "Services and APIs", "Java, Python, Spring, SQL, REST and GraphQL"],
      ["Cloud", "AWS", "EC2, ECS, Lambda, Step Functions, SQS, SNS, Kinesis, DynamoDB, S3, Athena, KMS, Secrets Manager, CloudWatch, CloudFormation and CDK"],
      ["Frontend", "Web applications", "React, TypeScript, JavaScript and Jest"]
    ] },
    { id: "projects", title: "Selected engineering work", nav: "Projects", rows: [
      ["Amazon · Checkout", "71% lower latency for eligibility checks", "I cut response time from 700 ms to 200 ms by calculating eligibility ahead of checkout. The service handled 56,000 requests per second at Prime Day peaks with 99.99% availability."],
      ["Amazon · Lending", "Page transitions fell from 18 seconds to 5 at the 90th percentile", "I moved lender requests into background workflows using AWS Step Functions and Lambda so customers could continue without waiting for every partner to respond."],
      ["Amazon · Data", "18 million customers’ records backfilled within 10 days", "I designed a fault-tolerant AWS Step Functions workflow to prepare historical data for analytics and eligibility checks."],
      ["Amazon · Personal Loans", "10,000+ customers per month discovered Personal Loans through Pay Later", "I added a link to Personal Loans on the Amazon Pay Later dashboard. It became the second-largest source of traffic to Personal Loans."],
      ["Amazon · AI", "From outage emails to scheduled downtime", "I built a Python agent with Amazon Bedrock that reads partner emails, checks the details and schedules downtime. When a request is unclear, the agent asks a person to review it."],
      ["Amazon · Operations", "Detecting deployment problems", "I built an agent that investigates deployment issues, pauses affected pipelines and alerts the engineers responsible for the change."],
      ["Amazon · Lending", "Isolating lender outages", "I added per-partner rate limits and circuit breakers to keep a single lender’s outage from disrupting other integrations."]
    ] },
    { id: "education", title: "Education", rows: [
      ["2018 – 2022", "National Institute of Technology Hamirpur", "B.Tech in Computer Science · CGPA 8.93"]
    ] },
    { id: "contact", title: "Contact", rows: [
      ["Email", "iamprachi.27@gmail.com", "", "mailto:iamprachi.27@gmail.com"],
      ["LinkedIn", "Prachi Vishnoi", "", "https://www.linkedin.com/in/prachivishnoi27/"],
      ["GitHub", "prachivishnoi27", "", "https://github.com/prachivishnoi27"],
      ["LeetCode · Top 9%", "bmwee", "", "https://leetcode.com/u/bmwee/"],
      ["Resume", "View resume", "", "https://drive.google.com/file/d/1Z57kR2TYqoaGGtLnhURc_g1L6_uqepsw/view?usp=sharing"]
    ] }
  ]
};
