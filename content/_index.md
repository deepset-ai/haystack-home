---
layout: index
header: dark
footer: light
title: Haystack
meta_title: "Haystack | Open-Source AI Framework for Production-Grade Agents"
description: Create agentic, context engineered AI systems using Haystack’s modular and customizable building blocks, built for real-world, production-ready applications.

launch_week_summary:
  text: "Haystack 3.0 shipped over five days."
  cta:
    text: See the recap
    url: /launch-week/haystack-3/

# Hero
hero:
  title: Open-Source AI Orchestration for <br/>Production-Grade Agents <br/>
  buttons:
    - buttonText: pip install haystack-ai
    - buttonText: Get Started with Haystack
      buttonColor: blue
      url: /overview/quick-start/

  logos:
    title: "Haystack Sets the Standard for Agentic AI Across Industries"
    row1:
      - image:
          url: /images/logos/telus.png
          alt: Telus Agriculture and Consumer Goods
      - image:
          url: /images/logos/lufthansa.png
          alt: Lufthansa Industry Solutions
      - image:
          url: /images/logos/accenture.png
          alt: Accenture
      # - image:
      #     url: /images/logos/nos.png
      #     alt: NOS
      - image:
          url: /images/logos/nvidia.png
          alt: NVIDIA
      - image:
          url: /images/logos/airbus.png
          alt: Airbus
      - image:
          url: /images/logos/aws.png
          alt: AWS
      - image:
          url: /images/logos/comcast.png
          alt: Comcast
      - image:
          url: /images/logos/zeit-online.png
          alt: Zeit Online
    # row2:
    #   - image:
    #       url: /images/logos/airbus.png
    #       alt: Airbus
    #   - image:
    #       url: /images/logos/aws.png
    #       alt: AWS
    #   - image:
    #       url: /images/logos/nvidia.png
    #       alt: NVIDIA
    #   - image:
    #       url: /images/logos/comcast.png
    #       alt: Comcast

  features:
    title: Why Teams Choose Haystack for their AI Workflows
    items:
      - title: Build Transparent, Context Engineered AI Systems
        icon: /images/icons/star-icon.svg
        text: |
          Orchestrate every step of your AI agent, from retrieval to reasoning to memory and tool use.

          Haystack’s modular framework gives you full visibility to inspect, debug, and optimize every decision your AI makes.

      - title: Integrate Freely with Your AI Stack
        icon: /images/icons/bot.svg
        text: |
          Connect to OpenAI, Anthropic, Mistral, Hugging Face, Weaviate, Pinecone, Elasticsearch, and more with no vendor lock-in.

          Haystack’s open architecture lets you mix and match components to fit your workflow.

      - title: Develop and Deploy Faster
        icon: /images/icons/develop.svg
        text: |
          Move from prototype to production using the same composable building blocks.

          Haystack lets you go from a proof-of-concept to a full production system with unified tooling for building, testing, and shipping your AI use cases.

      - title: Operate at Enterprise Scale
        icon: /images/icons/enterprise.svg
        text: |
          Run production workloads across any environment with built-in reliability and observability.

          Haystack Pipelines are serializable, cloud-agnostic, and Kubernetes-ready, with logging, monitoring, and deployment guides to support you.

  CTA:
    link: https://www.deepset.ai/products-and-services/deepset-ai-platform
    text: Learn how to extend Haystack with deepset AI Platform for faster building, easier iteration and instant deployment.
    logo: /images/logos/deepset-blue.png

comparison:
  title: Build and Scale with the Haystack Ecosystem
  subtitle: "From open source to enterprise: tools for every step of your AI journey"
  items:
    - image: /images/haystack-oss.png
      title: Haystack, AI Orchestration Framework
      text: |
        Open Source AI framework for building production-ready, LLM-powered agents and applications, on your own or with Community support.
      button:
        text: Start with Haystack
        color: "deepset-blue"
        url: "/overview/quick-start"
      
    - image: /images/haystack-enterprise-starter.png
      title: Enterprise Support
      text: |
        Enterprise-support for the Haystack framework, with exclusive access to: 
        
        - Private, secure engineering support
        - Best practices templates & deployment guides
        - Access to flexible services
        - Flexible pricing based on company size
      button:
        text: Get Enterprise Support
        color: "deepset-blue"
        url: "https://www.deepset.ai/products-and-services/haystack-enterprise"
    
    - image: /images/haystack-enterprise-platform.png
      title: AI Orchestration Platform
      text: |
        Sovereign AI toolset built on Haystack to accelerate and scale AI use cases with:

        - Visual, code-aligned pipeline design
        - Data, retrieval, and testing workflows
        - Secure access controls and auditability
        - Scalable cloud or on-prem deployment
      button:
        text: Learn more
        color: "deepset-blue"
        url: "https://www.deepset.ai/products-and-services/deepset-ai-platform"

# Logo garden
logos:
  anchor: logos
  title: "People in our community work for:"
  logoItems:
    - image:
        url: /images/logos/aws-dark.svg
        alt: AWS
    - image:
        url: /images/logos/nvidia-dark.svg
        alt: Nvidia
    - image:
        url: /images/logos/ibm-dark.svg
        alt: IBM
    - image:
        url: /images/logos/intel-dark.svg
        alt: Intel
    - image:
        url: /images/logos/comcast.svg
        alt: Comcast

# Use Cases
useCases:
  anchor: use-cases
  title: Haystack Use Cases
  items:
    - title: Advanced<br> RAG
      text: Build highly performant RAG pipelines with a multitude of retrieval and generation strategies. From hybrid retrieval to self-correction loops, Haystack has got you covered.
      icon: /images/icons/use-case-1.svg
    - title: AI<br> Agents
      text: Design production-ready AI agents with standardized tool calling and scalable context engineering. Branching and looping pipelines give you full control over complex, multi-step decision flows.
      icon: /images/icons/use-case-4.svg
    - title: Multimodal<br> AI
      text: Architect a next generation AI app around all modalities, not just text. Haystack can do tasks like image processing and audio transcription too.
      icon: /images/icons/use-case-1.svg
    - title: Conversational<br> AI
      text: All of our generators provide a standardized interface so that you can focus on building the perfect bot for your users.
      icon: /images/icons/use-case-2.svg
    - title: Content<br> Generation
      text: The flexibility and composability of Haystack’s prompt flow is unparalleled. Leverage our Jinja-2 templates and build a content generation engine that exactly matches your workflow.
      icon: /images/icons/use-case-3.svg

# Community
community:
  anchor: community
  # Set to true only while the Luma calendar has upcoming events; an empty calendar reads as an inactive project.
  showEvents: false
  title: Join the community
  discord:
    title: Join our Discord
    text: Our community on Discord is for everyone interested in NLP, using Haystack or even just getting started!
    ctaText: GET STARTED
    url: https://discord.com/invite/xYvH6drSmA
  ambassadorNote:
    title: Love Haystack? Help others build with it.
    text: Get recognized and supported by the Haystack team as a community Ambassador.
    buttonText: Become an Ambassador
    url: /ambassadors/
  newsletter:
    title: Sign up for<br> Haystack updates
    text: Stay tuned for the latest Haystack community news and events.
    inputPlaceholder: Enter your email
    buttonText: Subscribe
    successMessage: Thanks! You'll soon receive a confirmation email 📧

  communityTalks:
    - title: "Breaking Down DeepSeek-R1"
      videoId: 4HvosulBp7I

    - title: "Evaluating AI with Haystack"
      videoId: Dy-n_yC3Cto

    - title: "Adding Tools to Agentic Pipelines & Other Experimental Features"
      videoId: QWx3OzW2Pvo
---
