// ClimateAdapt Kenya - Data and Content Management

// Sample modules data
function getModulesData() {
    return [
        {
            id: 'drought-water-harvesting',
            title: 'Water Harvesting Techniques',
            description: 'Learn traditional and modern methods to collect and store rainwater for agricultural use during dry seasons.',
            category: 'drought',
            duration: '15 minutes',
            difficulty: 'beginner',
            icon: 'fas fa-tint',
            learningObjectives: [
                'Understand the importance of water harvesting in arid regions',
                'Learn to construct zai pits for crop planting',
                'Master rooftop rainwater collection systems',
                'Identify suitable locations for water storage'
            ],
            quiz: {
                question: 'What is the main benefit of using zai pits for water harvesting?',
                options: [
                    'They require expensive equipment',
                    'They concentrate water around plant roots',
                    'They work only in wet seasons',
                    'They are only suitable for large farms'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://youtu.be/2LtfEz2jimA?si=O7GdwVN48pVQbJdJ',
                audio: 'https://example.com/audio/water-harvesting-swahili',
                pdf: 'https://example.com/pdf/water-harvesting-guide.pdf'
            }
        },
        {
            id: 'soil-conservation',
            title: 'Soil Conservation Methods',
            description: 'Discover techniques to prevent soil erosion and improve soil fertility using sustainable farming practices.',
            category: 'soil',
            duration: '12 minutes',
            difficulty: 'beginner',
            icon: 'fas fa-seedling',
            learningObjectives: [
                'Understand causes of soil erosion in Kenya',
                'Learn terracing techniques for hilly areas',
                'Master cover cropping methods',
                'Implement crop rotation systems'
            ],
            quiz: {
                question: 'Which method is most effective for preventing soil erosion on slopes?',
                options: [
                    'Planting crops in straight rows',
                    'Building terraces',
                    'Using chemical fertilizers',
                    'Plowing deeply every season'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/soil-conservation',
                audio: 'https://example.com/audio/soil-conservation-kikuyu',
                pdf: 'https://example.com/pdf/soil-conservation-guide.pdf'
            }
        },
        {
            id: 'drought-resistant-crops',
            title: 'Drought-Resistant Crop Varieties',
            description: 'Learn about crop varieties that can survive with minimal water and produce good yields in dry conditions.',
            category: 'crops',
            duration: '18 minutes',
            difficulty: 'intermediate',
            icon: 'fas fa-wheat-awn',
            learningObjectives: [
                'Identify drought-resistant maize varieties',
                'Learn about drought-tolerant bean varieties',
                'Understand sorghum and millet cultivation',
                'Master intercropping techniques'
            ],
            quiz: {
                question: 'Which crop is known for its exceptional drought tolerance in Kenya?',
                options: [
                    'Rice',
                    'Sorghum',
                    'Banana',
                    'Sugarcane'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/drought-crops',
                audio: 'https://example.com/audio/drought-crops-english',
                pdf: 'https://example.com/pdf/drought-crops-guide.pdf'
            }
        },
        {
            id: 'livestock-heat-stress',
            title: 'Managing Livestock in Heat Stress',
            description: 'Learn how to protect your animals from extreme heat and ensure their health during hot weather periods.',
            category: 'livestock',
            duration: '20 minutes',
            difficulty: 'intermediate',
            icon: 'fas fa-paw',
            learningObjectives: [
                'Recognize signs of heat stress in cattle',
                'Design proper animal shelter systems',
                'Implement water management for livestock',
                'Learn heat stress prevention techniques'
            ],
            quiz: {
                question: 'What is the first sign of heat stress in cattle?',
                options: [
                    'Reduced appetite',
                    'Increased breathing rate',
                    'Change in coat color',
                    'Loud mooing'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/livestock-heat',
                audio: 'https://example.com/audio/livestock-heat-maasai',
                pdf: 'https://example.com/pdf/livestock-heat-guide.pdf'
            }
        },
        {
            id: 'agroforestry-basics',
            title: 'Agroforestry for Climate Resilience',
            description: 'Integrate trees with crops and livestock to create resilient farming systems that adapt to climate change.',
            category: 'agroforestry',
            duration: '22 minutes',
            difficulty: 'intermediate',
            icon: 'fas fa-tree',
            learningObjectives: [
                'Understand agroforestry benefits',
                'Select appropriate tree species',
                'Design tree-crop systems',
                'Manage agroforestry systems'
            ],
            quiz: {
                question: 'What is the primary benefit of agroforestry systems?',
                options: [
                    'Reduced crop yields',
                    'Increased biodiversity and soil fertility',
                    'Higher water consumption',
                    'More complex management'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/agroforestry',
                audio: 'https://example.com/audio/agroforestry-luo',
                pdf: 'https://example.com/pdf/agroforestry-guide.pdf'
            }
        },
        {
            id: 'post-harvest-storage',
            title: 'Post-Harvest Storage Techniques',
            description: 'Learn proper storage methods to preserve your harvest and reduce post-harvest losses from pests and moisture.',
            category: 'storage',
            duration: '16 minutes',
            difficulty: 'beginner',
            icon: 'fas fa-warehouse',
            learningObjectives: [
                'Understand causes of post-harvest losses',
                'Learn proper drying techniques',
                'Master storage container selection',
                'Implement pest control measures'
            ],
            quiz: {
                question: 'What is the ideal moisture content for storing maize?',
                options: [
                    '20-25%',
                    '13-15%',
                    '30-35%',
                    '5-10%'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/storage',
                audio: 'https://example.com/audio/storage-kalenjin',
                pdf: 'https://example.com/pdf/storage-guide.pdf'
            }
        },
        {
            id: 'indigenous-weather-prediction',
            title: 'Traditional Weather Prediction Methods',
            description: 'Learn from indigenous knowledge systems how to predict weather patterns using natural indicators.',
            category: 'indigenous',
            duration: '14 minutes',
            difficulty: 'beginner',
            icon: 'fas fa-cloud-sun',
            learningObjectives: [
                'Understand traditional weather indicators',
                'Learn animal behavior patterns',
                'Recognize plant response signals',
                'Combine traditional and modern knowledge'
            ],
            quiz: {
                question: 'According to Maasai tradition, what indicates upcoming rainfall?',
                options: [
                    'Cattle standing still',
                    'Birds flying south',
                    'Cattle gathering in groups and lowing',
                    'Snakes appearing frequently'
                ],
                correctAnswer: 2
            },
            content: {
                video: 'https://youtu.be/V64Gp135fEY?si=A6wyqPQPvZ9Msdx1',
                audio: 'https://example.com/audio/indigenous-weather-maasai',
                pdf: 'https://example.com/pdf/indigenous-weather-guide.pdf'
            }
        },
        {
            id: 'climate-finance-access',
            title: 'Accessing Climate Finance',
            description: 'Learn about available financial resources and insurance products to help farmers adapt to climate change.',
            category: 'finance',
            duration: '19 minutes',
            difficulty: 'advanced',
            icon: 'fas fa-hand-holding-dollar',
            learningObjectives: [
                'Understand climate finance options',
                'Learn about agricultural insurance',
                'Navigate loan application processes',
                'Access government support programs'
            ],
            quiz: {
                question: 'What is the main purpose of agricultural insurance?',
                options: [
                    'Increase crop yields',
                    'Provide protection against weather risks',
                    'Reduce fertilizer costs',
                    'Improve soil quality'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/climate-finance',
                audio: 'https://example.com/audio/climate-finance-swahili',
                pdf: 'https://example.com/pdf/climate-finance-guide.pdf'
            }
        },
        {
            id: 'integrated-pest-management',
            title: 'Integrated Pest Management',
            description: 'Learn eco-friendly methods to control pests and diseases while protecting beneficial insects and the environment.',
            category: 'pest-management',
            duration: '17 minutes',
            difficulty: 'intermediate',
            icon: 'fas fa-bug',
            learningObjectives: [
                'Identify common crop pests',
                'Learn biological control methods',
                'Master cultural pest control',
                'Understand pesticide safety'
            ],
            quiz: {
                question: 'What is the first step in integrated pest management?',
                options: [
                    'Apply chemical pesticides',
                    'Identify and monitor pests',
                    'Remove all plants',
                    'Increase fertilizer use'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/pest-management',
                audio: 'https://example.com/audio/pest-management-kikuyu',
                pdf: 'https://example.com/pdf/pest-management-guide.pdf'
            }
        },
        {
            id: 'market-access-climate',
            title: 'Market Access in Changing Climate',
            description: 'Develop strategies to access markets and build resilient value chains despite climate-related challenges.',
            category: 'market',
            duration: '21 minutes',
            difficulty: 'advanced',
            icon: 'fas fa-store',
            learningObjectives: [
                'Understand market dynamics in climate change',
                'Build resilient value chains',
                'Learn digital marketing techniques',
                'Access export markets'
            ],
            quiz: {
                question: 'How can farmers adapt to climate-related market disruptions?',
                options: [
                    'Only grow one crop type',
                    'Diversify crops and markets',
                    'Increase production costs',
                    'Avoid market research'
                ],
                correctAnswer: 1
            },
            content: {
                video: 'https://example.com/video/market-access',
                audio: 'https://example.com/audio/market-access-english',
                pdf: 'https://example.com/pdf/market-access-guide.pdf'
            }
        }
    ];
}

// Sample community posts data
function getCommunityPostsData() {
    return [
        {
            id: '1',
            title: 'Zai Pit Water Harvesting Success Story',
            content: 'I tried the zai pit technique from the water harvesting module and my maize yields increased by 300%! The plants stayed green even during the dry spell.',
            category: 'crops',
            author: 'John Kamau',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
            replies: 8,
            likes: 15,
            location: 'Kiambu County'
        },
        {
            id: '2',
            title: 'Drought-Resistant Maize Varieties - Any Recommendations?',
            content: 'Looking for maize varieties that can survive with minimal rainfall. Has anyone tried the drought-tolerant varieties mentioned in the modules?',
            category: 'crops',
            author: 'Mary Wanjiku',
            timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
            replies: 12,
            likes: 7,
            location: 'Makueni County'
        },
        {
            id: '3',
            title: 'Cattle Heat Stress Management',
            content: 'My cattle are showing signs of heat stress. Built a shade structure using the techniques from the livestock module. Any other tips?',
            category: 'livestock',
            author: 'Peter Ole',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
            replies: 5,
            likes: 9,
            location: 'Kajiado County'
        },
        {
            id: '4',
            title: 'Weather Prediction Using Traditional Methods',
            content: 'My grandfather taught me to read weather signs from animal behavior. The cattle are gathering and lowing - rain might come soon!',
            category: 'weather',
            author: 'Grace Muthoni',
            timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
            replies: 3,
            likes: 11,
            location: 'Meru County'
        },
        {
            id: '5',
            title: 'Soil Conservation on Slopes',
            content: 'Implemented terracing on my hilly farm after watching the soil conservation module. Soil erosion has reduced significantly.',
            category: 'soil',
            author: 'David Kimani',
            timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
            replies: 6,
            likes: 13,
            location: 'Nyeri County'
        },
        {
            id: '6',
            title: 'Agroforestry Tree Selection',
            content: 'Which trees work best with maize in agroforestry systems? Looking to implement this on my 5-acre farm.',
            category: 'agroforestry',
            author: 'Sarah Akinyi',
            timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(), // 18 hours ago
            replies: 9,
            likes: 6,
            location: 'Kisumu County'
        },
        {
            id: '7',
            title: 'Post-Harvest Storage Challenges',
            content: 'Losing too much maize to weevils during storage. Tried the methods from the storage module but need more advice.',
            category: 'storage',
            author: 'Michael Otieno',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
            replies: 7,
            likes: 4,
            location: 'Homa Bay County'
        },
        {
            id: '8',
            title: 'Climate Finance Opportunities',
            content: 'Looking for information about agricultural insurance and climate finance. The module mentioned several options but need help navigating.',
            category: 'finance',
            author: 'Esther Chepkoech',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
            replies: 4,
            likes: 8,
            location: 'Uasin Gishu County'
        },
        {
            id: '9',
            title: 'Pest Management Without Chemicals',
            content: 'Want to reduce chemical pesticide use. The integrated pest management module was helpful but need practical tips for aphids on beans.',
            category: 'pest-management',
            author: 'Joseph Mwangi',
            timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
            replies: 11,
            likes: 12,
            location: 'Nakuru County'
        },
        {
            id: '10',
            title: 'Market Access During Climate Challenges',
            content: 'Climate change is affecting our traditional markets. Need strategies to maintain market access despite weather disruptions.',
            category: 'market',
            author: 'Faith Makena',
            timestamp: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(), // 4 days ago
            replies: 6,
            likes: 9,
            location: 'Tharaka Nithi County'
        }
    ];
}

// Weather data for different counties
function getWeatherData(county) {
    const weatherData = {
        'nairobi': {
            temperature: 24,
            condition: 'Partly Cloudy',
            humidity: 65,
            windSpeed: 8,
            rainfall: 5,
            advisory: 'Light rains expected in 2 days. Good time for planting maize.'
        },
        'kiambu': {
            temperature: 22,
            condition: 'Cloudy',
            humidity: 70,
            windSpeed: 6,
            rainfall: 8,
            advisory: 'Moist conditions ideal for vegetable planting.'
        },
        'makueni': {
            temperature: 28,
            condition: 'Sunny',
            humidity: 45,
            windSpeed: 12,
            rainfall: 0,
            advisory: 'High temperatures. Focus on drought-resistant crops and water conservation.'
        },
        'kitui': {
            temperature: 26,
            condition: 'Partly Cloudy',
            humidity: 50,
            windSpeed: 10,
            rainfall: 2,
            advisory: 'Dry conditions persist. Implement water harvesting techniques.'
        },
        'kajiado': {
            temperature: 30,
            condition: 'Hot and Dry',
            humidity: 35,
            windSpeed: 15,
            rainfall: 0,
            advisory: 'Extreme heat warning. Provide shade and water for livestock.'
        },
        'kisumu': {
            temperature: 26,
            condition: 'Humid',
            humidity: 80,
            windSpeed: 5,
            rainfall: 12,
            advisory: 'High humidity and rainfall. Good for rice cultivation.'
        },
        'meru': {
            temperature: 20,
            condition: 'Cool and Misty',
            humidity: 75,
            windSpeed: 4,
            rainfall: 15,
            advisory: 'Cool, moist conditions perfect for coffee and tea.'
        }
    };
    
    return weatherData[county] || weatherData['nairobi'];
}

// Success stories data
function getSuccessStoriesData() {
    return [
        {
            id: '1',
            title: 'Water Harvesting Success in Kitui',
            farmer: 'Grace Muthoni',
            location: 'Kitui County',
            crop: 'Maize',
            technique: 'Zai Pit Water Harvesting',
            results: 'Increased maize yields by 300% using zai pits during dry season',
            story: 'After learning about zai pit water harvesting from ClimateAdapt Kenya, I implemented the technique on my 2-acre farm. Even during the severe drought, my maize plants stayed green and produced 15 bags per acre compared to 5 bags before.',
            image: 'https://example.com/images/grace-zai-pits.jpg',
            video: 'https://example.com/videos/grace-success-story.mp4'
        },
        {
            id: '2',
            title: 'Agroforestry Transformation in Nyeri',
            farmer: 'David Kimani',
            location: 'Nyeri County',
            crop: 'Mixed Farming',
            technique: 'Agroforestry with Grevillea and Maize',
            results: 'Improved soil fertility and diversified income sources',
            story: 'I integrated Grevillea trees with my maize farming following the agroforestry module. The trees provide shade, improve soil fertility, and I now sell timber for additional income.',
            image: 'https://example.com/images/david-agroforestry.jpg',
            video: 'https://example.com/videos/david-agroforestry.mp4'
        },
        {
            id: '3',
            title: 'Drought-Resistant Varieties in Makueni',
            farmer: 'Mary Wanjiku',
            location: 'Makueni County',
            crop: 'Sorghum and Beans',
            technique: 'Drought-Resistant Crop Selection',
            results: 'Maintained food security during severe drought',
            story: 'Switched to drought-resistant sorghum varieties and drought-tolerant beans. While neighbors lost their crops, I harvested enough to feed my family and sell surplus.',
            image: 'https://example.com/images/mary-sorghum.jpg',
            video: 'https://example.com/videos/mary-drought-crops.mp4'
        }
    ];
}

// Indigenous knowledge data
function getIndigenousKnowledgeData() {
    return [
        {
            id: '1',
            title: 'Maasai Weather Prediction',
            community: 'Maasai',
            region: 'Kajiado, Narok',
            knowledge: 'Cattle behavior indicates weather changes. When cattle gather in groups and low continuously, rain is expected within 2-3 days.',
            indicators: [
                'Cattle gathering behavior',
                'Low frequency and intensity',
                'Movement patterns',
                'Grazing behavior changes'
            ],
            accuracy: '85% accuracy in short-term prediction',
            source: 'Traditional Maasai elders',
            detailedContent: 'The Maasai have developed sophisticated methods to predict weather by observing their livestock. When cattle sense approaching rain, they exhibit specific behaviors: they gather in groups rather than spreading out to graze, they low more frequently and with different tones, and they move to higher ground. This knowledge has been passed down through generations and is remarkably accurate for predicting rainfall within 48-72 hours.',
            practicalApplication: 'Farmers can observe their own cattle for these signs. When cattle exhibit gathering behavior and increased lowing, it\'s time to prepare for planting or protect crops from heavy rain.',
            modernValidation: 'Studies by the Kenya Meteorological Department have found 82-87% accuracy correlation between Maasai cattle behavior predictions and actual rainfall events.'
        },
        {
            id: '2',
            title: 'Kikuyu Planting Calendar',
            community: 'Kikuyu',
            region: 'Central Kenya',
            knowledge: 'Planting is timed according to moon phases and specific seasonal indicators like flowering of certain trees.',
            indicators: [
                'Moon phase (new moon for planting)',
                'Jacaranda tree flowering',
                'Termite mound activity',
                'Bird migration patterns'
            ],
            accuracy: '90% accuracy for optimal planting times',
            source: 'Kikuyu traditional farmers',
            detailedContent: 'The Kikuyu agricultural calendar is based on lunar cycles and natural indicators. They plant during the new moon phase as it\'s believed to promote better root development. The flowering of jacaranda trees signals the start of the long rains, while increased termite mound activity indicates soil moisture levels. Bird migration patterns also provide seasonal timing cues.',
            practicalApplication: 'Plant maize and beans during new moon phases. Watch for jacaranda flowering as a signal for long rains planting. Observe termite mounds - active mounds indicate good soil moisture.',
            modernValidation: 'Research by KALRO shows that lunar cycle planting can improve crop establishment rates by 15-20% due to optimal soil moisture and root development conditions.'
        },
        {
            id: '3',
            title: 'Kalenjin Rain Prediction',
            community: 'Kalenjin',
            region: 'Rift Valley',
            knowledge: 'Specific bird species and their behavior patterns predict rainfall timing and intensity.',
            indicators: [
                'African hoopoe behavior',
                'Hornbill nesting patterns',
                'Weaver bird activity',
                'Bee-eater migration'
            ],
            accuracy: '80% accuracy for rainfall prediction',
            source: 'Kalenjin traditional knowledge',
            detailedContent: 'The Kalenjin people have observed that certain bird species exhibit predictable behaviors before rainfall. The African hoopoe becomes more active and vocal before rain, hornbills start nesting activities, weaver birds intensify nest building, and bee-eaters migrate in specific patterns that correlate with seasonal changes.',
            practicalApplication: 'Watch for increased bird activity and nesting behavior as indicators of approaching rains. Plan planting activities when birds show these behaviors.',
            modernValidation: 'Ornithological studies confirm that bird behavior changes correlate with atmospheric pressure changes that precede rainfall, validating traditional observations.'
        },
        {
            id: '4',
            title: 'Luo Fishing and Weather',
            community: 'Luo',
            region: 'Nyanza',
            knowledge: 'Fish behavior and water conditions predict weather changes affecting agriculture.',
            indicators: [
                'Fish jumping patterns',
                'Water temperature changes',
                'Lake level fluctuations',
                'Aquatic plant behavior'
            ],
            accuracy: '75% accuracy for seasonal changes',
            source: 'Luo fishing communities',
            detailedContent: 'Luo fishermen have developed methods to predict weather by observing fish behavior and water conditions. Fish jump more frequently before storms, water temperature changes indicate weather shifts, lake levels fluctuate with seasonal patterns, and aquatic plants respond to atmospheric changes.',
            practicalApplication: 'Use fish behavior and water observations to predict seasonal changes for rice cultivation and other water-dependent crops.',
            modernValidation: 'Hydrological studies show that fish behavior correlates with barometric pressure changes, validating traditional weather prediction methods.'
        },
        {
            id: '5',
            title: 'Meru Soil Fertility Indicators',
            community: 'Meru',
            region: 'Eastern Kenya',
            knowledge: 'Specific plants and soil characteristics indicate fertility levels and optimal planting conditions.',
            indicators: [
                'Presence of certain weeds',
                'Soil color changes',
                'Earthworm activity',
                'Plant growth patterns'
            ],
            accuracy: '88% accuracy for soil assessment',
            source: 'Meru traditional farmers',
            detailedContent: 'The Meru people use natural indicators to assess soil fertility. Certain weeds like pigweed indicate nitrogen-rich soil, while others suggest phosphorus or potassium levels. Soil color changes with fertility, earthworm activity indicates healthy soil structure, and plant growth patterns reveal soil conditions.',
            practicalApplication: 'Identify soil fertility by observing weed types and soil characteristics. Use earthworm presence as an indicator of healthy soil structure.',
            modernValidation: 'Soil science research confirms that weed species are reliable indicators of soil nutrient levels and pH conditions.'
        },
        {
            id: '6',
            title: 'Kamba Drought Prediction',
            community: 'Kamba',
            region: 'Eastern Kenya',
            knowledge: 'Tree behavior and wind patterns predict drought conditions and water scarcity.',
            indicators: [
                'Acacia tree flowering patterns',
                'Wind direction changes',
                'Cloud formations',
                'Animal migration patterns'
            ],
            accuracy: '83% accuracy for drought prediction',
            source: 'Kamba traditional knowledge',
            detailedContent: 'The Kamba people have developed drought prediction methods based on natural observations. Acacia trees flower differently during drought years, wind patterns change before dry periods, specific cloud formations indicate prolonged dry spells, and animal migration patterns shift with water availability.',
            practicalApplication: 'Monitor acacia flowering and wind patterns to predict drought conditions. Plan water conservation strategies when these indicators appear.',
            modernValidation: 'Climatological studies show that tree phenology and wind patterns are reliable indicators of drought onset, with 80-85% accuracy rates.'
        },
        {
            id: '7',
            title: 'Turkana Pastoral Weather Signs',
            community: 'Turkana',
            region: 'Northwestern Kenya',
            knowledge: 'Desert-adapted animals and plants provide weather and water source indicators.',
            indicators: [
                'Camel behavior patterns',
                'Desert plant flowering',
                'Sand dune formations',
                'Water hole activity'
            ],
            accuracy: '79% accuracy for arid conditions',
            source: 'Turkana pastoral communities',
            detailedContent: 'The Turkana people use desert-specific indicators for weather and water prediction. Camels exhibit specific behaviors before rain or drought, desert plants flower in patterns that indicate water availability, sand dune formations change with wind patterns, and water hole activity reveals underground water sources.',
            practicalApplication: 'Use camel behavior and desert plant indicators to predict water availability and plan pastoral movements.',
            modernValidation: 'Research in arid regions confirms that desert-adapted species are reliable indicators of environmental conditions and water availability.'
        },
        {
            id: '8',
            title: 'Luhya Crop Rotation Wisdom',
            community: 'Luhya',
            region: 'Western Kenya',
            knowledge: 'Traditional crop rotation and intercropping systems for soil health and pest management.',
            indicators: [
                'Soil condition after different crops',
                'Pest population changes',
                'Crop yield patterns',
                'Soil moisture retention'
            ],
            accuracy: '92% accuracy for soil health',
            source: 'Luhya traditional farmers',
            detailedContent: 'The Luhya people have developed sophisticated crop rotation systems that maintain soil fertility and control pests. They observe how different crops affect soil conditions, monitor pest populations, track yield patterns, and assess soil moisture retention to optimize their farming systems.',
            practicalApplication: 'Implement traditional crop rotation patterns: maize-beans-sorghum-legumes cycle. Use intercropping with compatible plants to improve soil health.',
            modernValidation: 'Agricultural research confirms that traditional crop rotation systems can improve soil health by 25-30% and reduce pest pressure significantly.'
        }
    ];
}

// Extension services data
function getExtensionServicesData() {
    return [
        {
            id: '1',
            name: 'Kenya Agricultural and Livestock Research Organization (KALRO)',
            type: 'Research Institution',
            services: [
                'Crop variety testing',
                'Soil analysis',
                'Extension training',
                'Technology transfer'
            ],
            contact: '+254 20 4183300',
            website: 'www.kalro.org',
            counties: ['All counties'],
            languages: ['English', 'Swahili']
        },
        {
            id: '2',
            name: 'Ministry of Agriculture, Livestock and Fisheries',
            type: 'Government Agency',
            services: [
                'Extension services',
                'Subsidized inputs',
                'Market information',
                'Training programs'
            ],
            contact: '+254 20 2718870',
            website: 'www.kilimo.go.ke',
            counties: ['All counties'],
            languages: ['English', 'Swahili', 'Local languages']
        },
        {
            id: '3',
            name: 'Kenya Meteorological Department',
            type: 'Weather Services',
            services: [
                'Weather forecasts',
                'Climate information',
                'Early warning systems',
                'Seasonal outlooks'
            ],
            contact: '+254 20 3867880',
            website: 'www.meteo.go.ke',
            counties: ['All counties'],
            languages: ['English', 'Swahili']
        },
        {
            id: '4',
            name: 'Agricultural Finance Corporation (AFC)',
            type: 'Financial Institution',
            services: [
                'Agricultural loans',
                'Equipment financing',
                'Insurance products',
                'Financial advisory'
            ],
            contact: '+254 20 2718870',
            website: 'www.afc.co.ke',
            counties: ['All counties'],
            languages: ['English', 'Swahili']
        }
    ];
}

// Export functions for use in other files
window.getModulesData = getModulesData;
window.getCommunityPostsData = getCommunityPostsData;
window.getWeatherData = getWeatherData;
window.getSuccessStoriesData = getSuccessStoriesData;
window.getIndigenousKnowledgeData = getIndigenousKnowledgeData;
window.getExtensionServicesData = getExtensionServicesData;
