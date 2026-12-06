// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-news",
          title: "News",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/news/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "Community service and teaching activities.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-successfully-defended-my-phd-thesis-at-politecnico-di-torino",
          title: 'Successfully defended my PhD thesis at Politecnico di Torino! 🎓',
          description: "",
          section: "News",},{id: "news-started-my-postdoc-at-kaust-in-the-sands-lab-with-marco-canini",
          title: 'Started my postdoc at KAUST in the SANDS Lab with Marco Canini!',
          description: "",
          section: "News",},{id: "news-our-paper-information-retrieval-in-the-age-of-generative-ai-the-rgb-model-has-been-accepted-at-acm-sigir-2025",
          title: 'Our paper “Information Retrieval in the Age of Generative AI: The RGB Model”...',
          description: "",
          section: "News",},{id: "news-our-paper-between-promise-and-pain-the-reality-of-automating-failure-analysis-in-microservices-with-llms-has-been-accepted-at-acm-apsys-2025",
          title: 'Our paper “Between Promise and Pain: The Reality of Automating Failure Analysis in...',
          description: "",
          section: "News",},{id: "news-invited-to-join-the-program-committee-of-kaust-rising-stars-ai-symposium-to-be-held-in-february-2026-subimit-your-applications-here",
          title: 'Invited to join the program committee of KAUST Rising Stars AI Symposium, to...',
          description: "",
          section: "News",},{id: "news-i-gave-two-talks-at-acm-sosp-co-located-events-i-presented-dmas-forge-at-the-1st-workshop-on-systems-for-agentic-ai-and-between-promise-and-pain-the-reality-of-automating-failure-analysis-in-microservices-with-llms-at-acm-apsys-2025",
          title: 'I gave two talks at ACM SOSP co-located events: I presented DMAS-Forge at...',
          description: "",
          section: "News",},{id: "news-µview-accepted-at-usenix-nsdi-26-this-is-a-collaboration-with-prof-theophilus-benson-at-cmu",
          title: 'µView accepted at USENIX NSDI ‘26! 🍾 This is a collaboration with Prof....',
          description: "",
          section: "News",},{id: "news-nika-officially-released-this-benchmark-reproduces-more-than-500-realistic-network-incidents-to-evaluate-ai-agents-on-network-troubleshooting",
          title: '🚀 NIKA officially released! This benchmark reproduces more than 500 realistic network incidents...',
          description: "",
          section: "News",},{id: "news-invited-to-join-the-program-committee-of-acm-apnet-2026-to-be-held-in-osaka-japan",
          title: 'Invited to join the program committee of ACM APNet 2026, to be held...',
          description: "",
          section: "News",},{id: "news-introducing-maestro-a-system-centric-evaluation-suite-for-multi-agent-systems-this-is-a-collaboration-with-beihang-university-and-mpi-sws",
          title: '📢 Introducing MAESTRO, a system-centric evaluation suite for multi-agent systems 🤖 This is...',
          description: "",
          section: "News",},{id: "news-opportunistic-telemetry-transport-in-hardware-accelerated-observability-pipelines-accepted-at-netcompute-2026-held-in-conjuction-with-ieee-infocom",
          title: 'Opportunistic Telemetry Transport in Hardware-Accelerated Observability Pipelines accepted at NetCompute 2026, held in...',
          description: "",
          section: "News",},{id: "news-congratulations-yangzhixin-our-paper-pets-inference-time-differentially-private-synthetic-time-series-generation-is-accepted-at-1st-iclr-workshop-on-time-series-in-the-age-of-large-models-tsalm-work-done-in-collaboration-with-chenxi-liu-cair-hong-kong-institute-of-science-amp-amp-innovation",
          title: '📈📉 Congratulations Yangzhixin! Our paper PETS: Inference-Time Differentially Private Synthetic Time Series Generation...',
          description: "",
          section: "News",},{id: "news-i-presented-µview-at-nsdi-2026-in-renton-wa-thanks-to-kasim-for-the-great-picture",
          title: 'I presented µView at NSDI 2026 in Renton (WA)! Thanks to Kasim for...',
          description: "",
          section: "News",},{id: "news-i-m-pleased-to-announce-that-i-ve-been-invited-to-serve-as-a-pc-member-for-the-upcoming-agentnet-2026-workshop-co-located-with-ieee-icnp-26-in-tempe-usa",
          title: 'I’m pleased to announce that I’ve been invited to serve as a PC...',
          description: "",
          section: "News",},{id: "news-maestro-has-been-accepted-as-a-demo-paper-at-acm-cais-2026",
          title: 'MAESTRO has been accepted as a demo paper at ACM CAIS 2026!',
          description: "",
          section: "News",},{id: "news-check-out-the-nika-website-explore-the-benchmark-learn-how-to-use-it-and-try-out-the-tool-to-evaluate-your-ai-agents-on-network-troubleshooting",
          title: '📚 Check out the NIKA website! Explore the benchmark, learn how to use...',
          description: "",
          section: "News",},{id: "news-calm-mas-️-️-has-been-accepted-at-acm-apsys-2026-we-address-the-question-what-if-we-treat-test-time-compute-as-an-elastic-knob-of-agentic-llm-applications-and-regulate-the-amount-of-per-session-computation-depending-on-the-congestion-state-of-the-serving-engine-mouheb-will-present-this-idea-and-share-our-findings-in-bangkok-️",
          title: 'CALM-MAS 🧘🏽‍♂️🧘🏽‍♂️ has been accepted at ACM APSys 2026. We address the question:...',
          description: "",
          section: "News",},{id: "news-thanks-to-itu-t-for-inviting-me-to-present-at-the-3rd-edition-of-their-workshop-at-the-crossroads-of-standards-and-research-ai-ml-datasets-for-future-networks-taking-place-online-on-october-26-2026-i-will-share-my-vision-on-how-to-build-realistic-and-large-scale-agentic-benchmarks-to-enable-progress-in-ai-driven-networking-operations",
          title: 'Thanks to ITU-T for inviting me to present at the 3rd edition of...',
          description: "",
          section: "News",},{id: "news-glad-of-being-an-invited-speaker-at-globalconnect-2026-organized-by-huawei-see-you-in-paris-on-september-14th",
          title: 'Glad of being an invited speaker at GlobalConnect 2026 organized by Huawei! See...',
          description: "",
          section: "News",},{id: "news-chamaleonet-will-appear-in-the-ieee-acm-transactions-on-networking-journal-like-chamaleons-can-change-skins-chamaleonet-can-mutate-any-live-network-into-a-programmable-network-telescope-significantly-enlarging-the-visibility-of-malicious-and-suspicious-traffic-entering-exiting-a-campus-or-enterprise-network-try-it-out-zhihao1998-chamaleonet",
          title: 'ChamaleoNet will appear in the IEEE/ACM Transactions on Networking journal. Like chamaleons 🦖...',
          description: "",
          section: "News",},{id: "news-invited-to-join-the-scientific-committee-of-the-kaust-rising-stars-in-ai-symposium-2027-leading-the-selection-for-agentic-ai-the-symposium-will-take-place-at-kaust-on-february-1-3-2027",
          title: 'Invited to join the Scientific Committee of the KAUST Rising Stars in AI...',
          description: "",
          section: "News",},{id: "news-invited-to-serve-as-a-travel-grants-co-chair-for-acm-conext-2027-to-be-held-in-rio-de-janeiro-brazil",
          title: 'Invited to serve as a Travel Grants Co-Chair for ACM CoNEXT 2027, to...',
          description: "",
          section: "News",},{id: "news-invited-to-serve-on-the-technical-program-committee-of-acm-conext-2027-planned-for-rio-de-janeiro-brazil-in-december-2027",
          title: 'Invited to serve on the Technical Program Committee of ACM CoNEXT 2027, planned...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%6C%65%73%73%61%6E%64%72%6F.%63%6F%72%6E%61%63%63%68%69%61@%6B%61%75%73%74.%65%64%75.%73%61", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/alessandrocornacchia", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/alessandro-cornacchia-53b3611ab", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-4734-3321", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=xxEo3k4AAAAJ", "_blank");
        },
      },{
        id: 'social-strava',
        title: 'Strava',
        section: 'Socials',
        handler: () => {
          window.open("https://www.strava.com/athletes/51969792", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
