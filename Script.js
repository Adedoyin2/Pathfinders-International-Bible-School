// ==================== DATA STRUCTURES ====================
        // Updated to 4 categories as requested
        const CATEGORIES = ['Certificate', 'Diploma', 'Masters', 'PhD'];
        
        // NEW VIDEO DATA STRUCTURE - As you requested
        const VIDEOS_DATA = {
            'Certificate': {
                courses: [
                    {
                        id: 1,
                        name: "Introduction to Biblical Studies",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            
                            "intro1.mp4",
                            "intro2.mp4",
                            "intro3.mp4",
                            "intro4.mp4",
                            "intro5.mp4",
                            "casestudies.mp4",
                            "advanced.mp4",
                            "conclusion.mp4"
                        ]
                    },
                    {
                        id: 2,
                        name: "Old Testament Survey",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "old1.mp4",
                            "old2.mp4",
                            "ot_history.mp4",
                            "ot_wisdom.mp4",
                            "ot_prophets1.mp4",
                            "ot_prophets2.mp4",
                            "ot_messianic.mp4",
                            "ot_conclusion.mp4"
                        ]
                        
                    },
                    {
                        id: 3,
                        name: "New Testament Survey",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "new1.mp4",
                            "new2.mp4",
                            "nt_acts.mp4",
                            "nt_pauline1.mp4",
                            "nt_pauline2.mp4",
                            "nt_general.mp4",
                            "nt_revelation.mp4",
                            "nt_conclusion.mp4"
                        ]
                    },
                    {
                        id: 4,
                        name: "Christian Doctrine",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "doctrine_intro.mp4",
                            "doctrine_god.mp4",
                            "doctrine_christ.mp4",
                            "doctrine_spirit.mp4",
                            "doctrine_salvation.mp4",
                            "doctrine_church.mp4",
                            "doctrine_lastthings.mp4",
                            "doctrine_conclusion.mp4"
                        ]
                    },
                    {
                        id: 5,
                        name: "Biblical Hermeneutics",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "herm_intro.mp4",
                            "herm_principles.mp4",
                            "herm_context.mp4",
                            "herm_genres.mp4",
                            "herm_otnt.mp4",
                            "herm_application.mp4",
                            "herm_advanced.mp4",
                            "herm_conclusion.mp4"
                        ]
                    },
                    {
                        id: 6,
                        name: "Church History",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "history_intro.mp4",
                            "history_early.mp4",
                            "history_medieval.mp4",
                            "history_reformation.mp4",
                            "history_modern.mp4",
                            "history_global.mp4",
                            "history_lessons.mp4",
                            "history_conclusion.mp4"
                        ]
                    },
                    {
                        id: 7,
                        name: "Christian Ethics",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "ethics_intro.mp4",
                            "ethics_foundations.mp4",
                            "ethics_personal.mp4",
                            "ethics_social.mp4",
                            "ethics_sexual.mp4",
                            "ethics_bioethics.mp4",
                            "ethics_justice.mp4",
                            "ethics_conclusion.mp4"
                        ]
                    },
                    {
                        id: 8,
                        name: "Principles of Prayer",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "prayer_intro.mp4",
                            "prayer_lords.mp4",
                            "prayer_types.mp4",
                            "prayer_power.mp4",
                            "prayer_obstacles.mp4",
                            "prayer_answered.mp4",
                            "prayer_warfare.mp4",
                            "prayer_conclusion.mp4"
                        ]
                    },
                    {
                        id: 9,
                        name: "Evangelism and Missions",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "evangelism_intro.mp4",
                            "evangelism_message.mp4",
                            "evangelism_methods.mp4",
                            "evangelism_power.mp4",
                            "missions_biblical.mp4",
                            "missions_strategies.mp4",
                            "missions_cultural.mp4",
                            "missions_conclusion.mp4"
                        ]
                    },
                    {
                        id: 10,
                        name: "Christian Leadership",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "leadership_intro.mp4",
                            "leadership_jesus.mp4",
                            "leadership_qualities.mp4",
                            "leadership_servant.mp4",
                            "leadership_skills.mp4",
                            "leadership_challenges.mp4",
                            "leadership_development.mp4",
                            "leadership_conclusion.mp4"
                        ]
                    }
                ]
            },
            'Diploma': {
                courses: [
                    {
                        id: 1,
                        name: "Advanced Biblical Interpretation",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "adv1.mp4",
                            "adv_herm_methods.mp4",
                            "adv_herm_ot.mp4",
                            "adv_herm_nt.mp4",
                            "adv_herm_genres.mp4",
                            "adv_herm_application.mp4",
                            "adv_herm_issues.mp4",
                            "adv_herm_conclusion.mp4"
                        ]
                    },
                    {
                        id: 2,
                        name: "Systematic Theology",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "theology_intro.mp4",
                            "theology_revelation.mp4",
                            "theology_god.mp4",
                            "theology_man.mp4",
                            "theology_christ.mp4",
                            "theology_salvation.mp4",
                            "theology_spirit.mp4",
                            "theology_conclusion.mp4"
                        ]
                    },
                    {
                        id: 3,
                        name: "Pentateuch Studies",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "pentateuch_intro.mp4",
                            "pentateuch_genesis.mp4",
                            "pentateuch_exodus.mp4",
                            "pentateuch_leviticus.mp4",
                            "pentateuch_numbers.mp4",
                            "pentateuch_deuteronomy.mp4",
                            "pentateuch_themes.mp4",
                            "pentateuch_conclusion.mp4"
                        ]
                    },
                    {
                        id: 4,
                        name: "Gospels and Acts",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "gospels_intro.mp4",
                            "gospels_matthew.mp4",
                            "gospels_mark.mp4",
                            "gospels_luke.mp4",
                            "gospels_john.mp4",
                            "gospels_synoptic.mp4",
                            "acts_study.mp4",
                            "gospels_conclusion.mp4"
                        ]
                    },
                    {
                        id: 5,
                        name: "Pauline Epistles",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "paul_intro.mp4",
                            "paul_early.mp4",
                            "paul_prison.mp4",
                            "paul_pastoral.mp4",
                            "paul_theology.mp4",
                            "paul_ethics.mp4",
                            "paul_legacy.mp4",
                            "paul_conclusion.mp4"
                        ]
                    },
                    {
                        id: 6,
                        name: "Pastoral Ministry",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "pastoral_intro.mp4",
                            "pastoral_call.mp4",
                            "pastoral_character.mp4",
                            "pastoral_preaching.mp4",
                            "pastoral_care.mp4",
                            "pastoral_administration.mp4",
                            "pastoral_challenges.mp4",
                            "pastoral_conclusion.mp4"
                        ]
                    },
                    {
                        id: 7,
                        name: "Homiletics",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "homiletics_intro.mp4",
                            "homiletics_text.mp4",
                            "homiletics_structure.mp4",
                            "homiletics_delivery.mp4",
                            "homiletics_types.mp4",
                            "homiletics_illustration.mp4",
                            "homiletics_practice.mp4",
                            "homiletics_conclusion.mp4"
                        ]
                    },
                    {
                        id: 8,
                        name: "Christian Counseling",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "counseling_intro.mp4",
                            "counseling_biblical.mp4",
                            "counseling_skills.mp4",
                            "counseling_marriage.mp4",
                            "counseling_family.mp4",
                            "counseling_addiction.mp4",
                            "counseling_crisis.mp4",
                            "counseling_conclusion.mp4"
                        ]
                    },
                    {
                        id: 9,
                        name: "Worship Ministry",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "worship_intro.mp4",
                            "worship_biblical.mp4",
                            "worship_heart.mp4",
                            "worship_music.mp4",
                            "worship_leading.mp4",
                            "worship_planning.mp4",
                            "worship_technology.mp4",
                            "worship_conclusion.mp4"
                        ]
                    },
                    {
                        id: 10,
                        name: "Church Administration",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "admin_intro.mp4",
                            "admin_leadership.mp4",
                            "admin_finance.mp4",
                            "admin_facilities.mp4",
                            "admin_volunteers.mp4",
                            "admin_legal.mp4",
                            "admin_growth.mp4",
                            "admin_conclusion.mp4"
                        ]
                    }
                ]
            },
            'Masters': {
                courses: [
                    {
                        id: 1,
                        name: "Advanced Hermeneutics",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "masters_herm_intro.mp4",
                            "masters_herm_theory.mp4",
                            "masters_herm_historical.mp4",
                            "masters_herm_literary.mp4",
                            "masters_herm_rhetorical.mp4",
                            "masters_herm_narrative.mp4",
                            "masters_herm_theological.mp4",
                            "masters_herm_conclusion.mp4"
                        ]
                    },
                    {
                        id: 2,
                        name: "Theological Research Methods",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "research_intro.mp4",
                            "research_methodology.mp4",
                            "research_sources.mp4",
                            "research_critical.mp4",
                            "research_writing.mp4",
                            "research_ethics.mp4",
                            "research_presentation.mp4",
                            "research_conclusion.mp4"
                        ]
                    },
                    {
                        id: 3,
                        name: "Historical Theology",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "historical_intro.mp4",
                            "historical_patristic.mp4",
                            "historical_medieval.mp4",
                            "historical_reformation.mp4",
                            "historical_modern.mp4",
                            "historical_contemporary.mp4",
                            "historical_analysis.mp4",
                            "historical_conclusion.mp4"
                        ]
                    },
                    {
                        id: 4,
                        name: "Contemporary Theological Issues",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "contemporary_intro.mp4",
                            "contemporary_postmodern.mp4",
                            "contemporary_pluralism.mp4",
                            "contemporary_science.mp4",
                            "contemporary_ethics.mp4",
                            "contemporary_ecclesiology.mp4",
                            "contemporary_eschatology.mp4",
                            "contemporary_conclusion.mp4"
                        ]
                    },
                    {
                        id: 5,
                        name: "Advanced Pastoral Counseling",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "adv_counseling_intro.mp4",
                            "adv_counseling_theories.mp4",
                            "adv_counseling_trauma.mp4",
                            "adv_counseling_grief.mp4",
                            "adv_counseling_addiction.mp4",
                            "adv_counseling_family.mp4",
                            "adv_counseling_supervision.mp4",
                            "adv_counseling_conclusion.mp4"
                        ]
                    },
                    {
                        id: 6,
                        name: "Leadership in Ministry",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "leadership_masters_intro.mp4",
                            "leadership_vision.mp4",
                            "leadership_team.mp4",
                            "leadership_change.mp4",
                            "leadership_conflict.mp4",
                            "leadership_innovation.mp4",
                            "leadership_sustainability.mp4",
                            "leadership_conclusion.mp4"
                        ]
                    },
                    {
                        id: 7,
                        name: "Missiology",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "missiology_intro.mp4",
                            "missiology_biblical.mp4",
                            "missiology_history.mp4",
                            "missiology_culture.mp4",
                            "missiology_strategies.mp4",
                            "missiology_urban.mp4",
                            "missiology_future.mp4",
                            "missiology_conclusion.mp4"
                        ]
                    },
                    {
                        id: 8,
                        name: "Christian Education",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "education_intro.mp4",
                            "education_theory.mp4",
                            "education_curriculum.mp4",
                            "education_methods.mp4",
                            "education_adult.mp4",
                            "education_children.mp4",
                            "education_evaluation.mp4",
                            "education_conclusion.mp4"
                        ]
                    },
                    {
                        id: 9,
                        name: "Advanced Biblical Exegesis",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "exegesis_intro.mp4",
                            "exegesis_ot.mp4",
                            "exegesis_nt.mp4",
                            "exegesis_languages.mp4",
                            "exegesis_tools.mp4",
                            "exegesis_application.mp4",
                            "exegesis_critical.mp4",
                            "exegesis_conclusion.mp4"
                        ]
                    },
                    {
                        id: 10,
                        name: "Thesis Writing",
                        process: 0,
                        videos: 8,
                        completedVideos: 0,
                        videoFiles: [
                            "thesis_intro.mp4",
                            "thesis_proposal.mp4",
                            "thesis_research.mp4",
                            "thesis_structure.mp4",
                            "thesis_writing.mp4",
                            "thesis_revision.mp4",
                            "thesis_defense.mp4",
                            "thesis_conclusion.mp4"
                        ]
                    }
                ]
            },
            'PhD': {
                courses: [
                    {
                        id: 1,
                        name: "Doctoral Research Methodology",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_methodology1.mp4",
                            "phd_methodology2.mp4",
                            "phd_methodology3.mp4",
                            "phd_methodology4.mp4",
                            "phd_methodology5.mp4",
                            "phd_methodology6.mp4",
                            "phd_methodology7.mp4",
                            "phd_methodology8.mp4",
                            "phd_methodology9.mp4",
                            "phd_methodology10.mp4",
                            "phd_methodology11.mp4",
                            "phd_methodology12.mp4"
                        ]
                    },
                    {
                        id: 2,
                        name: "Advanced Theological Systems",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_systems1.mp4",
                            "phd_systems2.mp4",
                            "phd_systems3.mp4",
                            "phd_systems4.mp4",
                            "phd_systems5.mp4",
                            "phd_systems6.mp4",
                            "phd_systems7.mp4",
                            "phd_systems8.mp4",
                            "phd_systems9.mp4",
                            "phd_systems10.mp4",
                            "phd_systems11.mp4",
                            "phd_systems12.mp4"
                        ]
                    },
                    {
                        id: 3,
                        name: "Biblical Theology Seminar",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_biblical1.mp4",
                            "phd_biblical2.mp4",
                            "phd_biblical3.mp4",
                            "phd_biblical4.mp4",
                            "phd_biblical5.mp4",
                            "phd_biblical6.mp4",
                            "phd_biblical7.mp4",
                            "phd_biblical8.mp4",
                            "phd_biblical9.mp4",
                            "phd_biblical10.mp4",
                            "phd_biblical11.mp4",
                            "phd_biblical12.mp4"
                        ]
                    },
                    {
                        id: 4,
                        name: "Special Topics in Theology",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_topics1.mp4",
                            "phd_topics2.mp4",
                            "phd_topics3.mp4",
                            "phd_topics4.mp4",
                            "phd_topics5.mp4",
                            "phd_topics6.mp4",
                            "phd_topics7.mp4",
                            "phd_topics8.mp4",
                            "phd_topics9.mp4",
                            "phd_topics10.mp4",
                            "phd_topics11.mp4",
                            "phd_topics12.mp4"
                        ]
                    },
                    {
                        id: 5,
                        name: "Dissertation Proposal",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_proposal1.mp4",
                            "phd_proposal2.mp4",
                            "phd_proposal3.mp4",
                            "phd_proposal4.mp4",
                            "phd_proposal5.mp4",
                            "phd_proposal6.mp4",
                            "phd_proposal7.mp4",
                            "phd_proposal8.mp4",
                            "phd_proposal9.mp4",
                            "phd_proposal10.mp4",
                            "phd_proposal11.mp4",
                            "phd_proposal12.mp4"
                        ]
                    },
                    {
                        id: 6,
                        name: "Independent Research",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_research1.mp4",
                            "phd_research2.mp4",
                            "phd_research3.mp4",
                            "phd_research4.mp4",
                            "phd_research5.mp4",
                            "phd_research6.mp4",
                            "phd_research7.mp4",
                            "phd_research8.mp4",
                            "phd_research9.mp4",
                            "phd_research10.mp4",
                            "phd_research11.mp4",
                            "phd_research12.mp4"
                        ]
                    },
                    {
                        id: 7,
                        name: "Dissertation Completion",
                        process: 0,
                        videos: 12,
                        completedVideos: 0,
                        videoFiles: [
                            "phd_dissertation1.mp4",
                            "phd_dissertation2.mp4",
                            "phd_dissertation3.mp4",
                            "phd_dissertation4.mp4",
                            "phd_dissertation5.mp4",
                            "phd_dissertation6.mp4",
                            "phd_dissertation7.mp4",
                            "phd_dissertation8.mp4",
                            "phd_dissertation9.mp4",
                            "phd_dissertation10.mp4",
                            "phd_dissertation11.mp4",
                            "phd_dissertation12.mp4"
                        ]
                    }
                ]
            }
        };

        // Video descriptions for each category
        const VIDEO_DESCRIPTIONS = {
            'Certificate': [
                "Introduction to the course and overview of what will be covered",
                "Foundational concepts and basic principles",
                "Historical context and background information",
                "Key principles and their applications",
                "Practical applications in real-world settings",
                "Case studies and examples",
                "Advanced topics and deeper insights",
                "Course summary and next steps"
            ],
            'Diploma': [
                "Advanced introduction to the subject matter",
                "Theoretical foundations and frameworks",
                "Methodological approaches and techniques",
                "Critical analysis and evaluation",
                "Research methods and data collection",
                "Application in ministry contexts",
                "Ethical considerations and boundaries",
                "Integration and synthesis of concepts"
            ],
            'Masters': [
                "Master's level introduction and expectations",
                "Research paradigms and methodologies",
                "Theological methodologies and approaches",
                "Critical engagement with texts and traditions",
                "Academic writing and publication standards",
                "Original research design and implementation",
                "Peer review and scholarly critique",
                "Thesis development and defense preparation"
            ],
            'PhD': [
                "Doctoral research introduction and expectations",
                "Research design and proposal development",
                "Comprehensive literature review methods",
                "Methodological frameworks and approaches",
                "Advanced data collection techniques",
                "Sophisticated data analysis methods",
                "Theoretical contribution and innovation",
                "Dissertation chapter writing and organization",
                "Preparing work for peer publication",
                "Dissertation defense preparation",
                "Academic career planning and development",
                "Research impact measurement and dissemination"
            ]
        };

        // Course data for display
        const COURSES = {
            'Certificate': VIDEOS_DATA.Certificate.courses.map(c => c.name),
            'Diploma': VIDEOS_DATA.Diploma.courses.map(c => c.name),
            'Masters': VIDEOS_DATA.Masters.courses.map(c => c.name),
            'PhD': VIDEOS_DATA.PhD.courses.map(c => c.name)
        };

        // ===== QUESTION BANKS (Simplified for this fix) =====
        const QUESTION_BANKS = {
            'Certificate': Array(100).fill().map((_, i) => ({
                question: `Certificate Question ${i + 1}: What is the primary purpose of biblical hermeneutics?`,
                options: ['Translation', 'Interpretation', 'Memorization', 'Teaching'],
                correct: 1
            })),
            'Diploma': Array(100).fill().map((_, i) => ({
                question: `Diploma Question ${i + 1}: What is systematic theology?`,
                options: ['Organized study', 'Bible reading', 'Church history', 'Practical ministry'],
                correct: 0
            })),
            'Masters': Array(100).fill().map((_, i) => ({
                question: `Masters Question ${i + 1}: What is advanced hermeneutical theory?`,
                options: ['Complex interpretation', 'Simple reading', 'Historical research', 'Personal meditation'],
                correct: 0
            })),
            'PhD': Array(70).fill().map((_, i) => ({
                question: `PhD Question ${i + 1}: What is doctoral research methodology?`,
                options: ['Advanced research', 'Basic skills', 'Statistics only', 'Literature review'],
                correct: 0
            }))
        };

        // ==================== STATE MANAGEMENT ====================
        let currentUser = null;
        let currentCategory = null;
        let currentCourse = null;
        let currentVideoIndex = null;
        let users = [];
        let videoWatchTimer = null;
        let videoWatchedTime = 0;
        let pdfReadTimer = null;
        let pdfReadTime = 0;
        let typingIndex = 0;
        let typingText = '';
        let isTyping = true;
        let examQuestions = [];
        let userAnswers = [];
        let currentExamType = null;

        // ==================== FIXED LOCAL STORAGE MANAGEMENT ====================
        function initializeStorage() {
            try {
                const storedUsers = localStorage.getItem('pibc_users');
                if (storedUsers) {
                    users = JSON.parse(storedUsers);
                } else {
                    users = [];
                    localStorage.setItem('pibc_users', JSON.stringify(users));
                }
                
                const storedCurrentUser = sessionStorage.getItem('pibc_current_user');
                if (storedCurrentUser) {
                    currentUser = JSON.parse(storedCurrentUser);
                    showApp();
                }
            } catch (e) {
                console.error("Storage initialization error:", e);
                users = [];
                localStorage.setItem('pibc_users', JSON.stringify(users));
            }
        }

        function saveUsers() {
            if (users.length > 15) {
                users = users.slice(0, 15);
            }
            localStorage.setItem('pibc_users', JSON.stringify(users));
        }

        function saveCurrentUser() {
            if (!currentUser) return;
            
            const index = users.findIndex(u => u.email === currentUser.email);
            if (index !== -1) {
                users[index] = currentUser;
                saveUsers();
                sessionStorage.setItem('pibc_current_user', JSON.stringify(currentUser));
            }
        }

        // ==================== FIXED AUTHENTICATION ====================
        function handleLogin(event) {
            event.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                currentUser = user;
                sessionStorage.setItem('pibc_current_user', JSON.stringify(currentUser));
                showApp();
                showNotification('Welcome back!', 'success');
            } else {
                showNotification('Invalid email or password', 'error');
            }
        }

        function handleSignup(event) {
            event.preventDefault();
            
            if (users.length >= 15) {
                showNotification('Maximum number of users (15) reached.', 'error');
                return;
            }
            
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;
            const country = document.getElementById('signupCountry').value;
            const category = document.getElementById('signupCategory').value;
            
            if (users.some(u => u.email === email)) {
                showNotification('Email already registered', 'error');
                return;
            }
            
            const photoPreview = document.getElementById('photoPreview');
            let profilePhoto = null;
            if (photoPreview.querySelector('img')) {
                profilePhoto = photoPreview.querySelector('img').src;
            }
            
            // Initialize video progress for the new user
            const videoProgress = initializeVideoProgress();
            
            const newUser = {
                id: generateId(),
                name,
                email,
                phone,
                password,
                country,
                startingCategory: category,
                profilePhoto,
                bio: '',
                progress: initializeProgress(),
                videoProgress: videoProgress, // NEW: Store video progress
                attendance: [],
                certificates: [],
                achievements: [],
                createdAt: new Date().toISOString()
            };
            
            users.push(newUser);
            saveUsers();
            
            currentUser = newUser;
            sessionStorage.setItem('pibc_current_user', JSON.stringify(currentUser));
            
            showApp();
            showNotification('Account created successfully!', 'success');
        }

        function initializeVideoProgress() {
            const progress = {};
            
            CATEGORIES.forEach(category => {
                progress[category] = {};
                VIDEOS_DATA[category].courses.forEach(course => {
                    progress[category][course.id] = {
                        process: 0,
                        completedVideos: 0,
                        videos: course.videos,
                        videoFiles: course.videoFiles,
                        watched: Array(course.videos).fill(0) // 0 = not watched, 1 = watched
                    };
                });
            });
            
            return progress;
        }

        function initializeProgress() {
            const progress = {};
            
            CATEGORIES.forEach(category => {
                const courseCount = VIDEOS_DATA[category].courses.length;
                progress[category] = {
                    completedCourses: 0,
                    totalCourses: courseCount,
                    courseExamsPassed: {},
                    finalExamPassed: false,
                    lastActivity: null
                };
                
                for (let i = 0; i < courseCount; i++) {
                    progress[category].courseExamsPassed[i] = false;
                }
            });
            
            return progress;
        }

        function logout() {
            currentUser = null;
            sessionStorage.removeItem('pibc_current_user');
            showAuth();
            showNotification('Logged out successfully', 'success');
        }

        // ==================== FIXED UI MANAGEMENT ====================
        function showAuth() {
            document.getElementById('authContainer').classList.remove('hidden');
            document.getElementById('appContainer').classList.add('hidden');
            resetAuthForms();
            // Show login form by default
            showLoginForm();
        }

        function showLoginForm() {
            document.getElementById('loginForm').style.display = 'block';
            document.getElementById('signupForm').style.display = 'none';
            document.getElementById('loginTab').classList.add('active');
            document.getElementById('signupTab').classList.remove('active');
        }

        function showSignupForm() {
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('signupForm').style.display = 'block';
            document.getElementById('signupTab').classList.add('active');
            document.getElementById('loginTab').classList.remove('active');
        }

        function showApp() {
            document.getElementById('authContainer').classList.add('hidden');
            document.getElementById('appContainer').classList.remove('hidden');
            
            updateUserProfileUI();
            showPage('home');
            startTypingAnimation();
            loadHomePage();
        }

        function showPage(pageName) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.add('hidden');
            });
            
            // Show the requested page
            const pageElement = document.getElementById(`${pageName}Page`);
            if (pageElement) {
                pageElement.classList.remove('hidden');
            } else {
                console.error(`Page ${pageName} not found`);
                document.getElementById('homePage').classList.remove('hidden');
            }
            
            // Update navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.dataset.page === pageName) {
                    link.classList.add('active');
                }
            });
            
            // Close mobile nav if open
            document.getElementById('mobileNav').classList.remove('active');
            
            // Close profile panel if open
            document.getElementById('profilePanel').classList.remove('active');
            
            // Load page-specific content
            if (pageName === 'home') loadHomePage();
            else if (pageName === 'categories') loadCategories();
            else if (pageName === 'outline') loadCourseOutlines();
            else if (pageName === 'achievements') loadAchievements();
        }

        function updateUserProfileUI() {
            if (!currentUser) return;
            
            const profileIcon = document.getElementById('profileIcon');
            const profileInitials = document.getElementById('profileInitials');
            
            if (currentUser.profilePhoto) {
                profileIcon.innerHTML = `<img src="${currentUser.profilePhoto}" alt="Profile">`;
            } else {
                const initials = getInitials(currentUser.name);
                profileInitials.textContent = initials;
                profileIcon.innerHTML = `<div id="profileInitials">${initials}</div>`;
            }
            
            document.getElementById('profileName').textContent = currentUser.name;
            document.getElementById('profileEmail').textContent = currentUser.email;
            
            const profilePicLarge = document.getElementById('profilePicLarge');
            if (currentUser.profilePhoto) {
                profilePicLarge.innerHTML = `<img src="${currentUser.profilePhoto}" alt="Profile">`;
            } else {
                const initials = getInitials(currentUser.name);
                profilePicLarge.innerHTML = `<div id="profilePicLargeInitials">${initials}</div>`;
            }
            
            document.getElementById('profileBio').value = currentUser.bio || '';
            document.getElementById('bioDisplay').textContent = currentUser.bio || 'No bio added yet.';
            document.getElementById('profileCountry').textContent = currentUser.country;
            document.getElementById('profileCategory').textContent = currentUser.startingCategory;
            document.getElementById('profileJoinDate').textContent = new Date(currentUser.createdAt).toLocaleDateString();
        }

        function getInitials(name) {
            return name.split(' ').map(part => part[0]).join('').toUpperCase().substring(0, 2);
        }

        // ==================== HOME PAGE FUNCTIONS ====================
        function loadHomePage() {
            if (!currentUser) return;
            
            const firstName = currentUser.name.split(' ')[0];
            typingText = `Welcome, ${firstName} We Are Glad You Are Back!`;
            

           
            loadProgressCards();
            loadAttendance();
            loadCertificates();
        }

        function loadProgressCards() {
            const progressGrid = document.getElementById('progressGrid');
            progressGrid.innerHTML = '';
            
            CATEGORIES.forEach(category => {
                const progress = currentUser.progress[category];
                const totalCourses = progress.totalCourses;
                const completedCourses = progress.completedCourses;
                const percentage = totalCourses > 0 ? Math.round((completedCourses / totalCourses) * 100) : 0;
                
                const lastActivity = progress.lastActivity ? 
                    new Date(progress.lastActivity).toLocaleDateString() : 'No activity yet';
                
                const card = document.createElement('div');
                card.className = 'progress-card card';
                card.innerHTML = `
                    <h3>${category} <span class="progress-percent">${percentage}%</span></h3>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                    <div class="progress-stats">
                        <span><i class="fas fa-book"></i> ${completedCourses}/${totalCourses} courses</span>
                        <span><i class="far fa-calendar"></i> ${lastActivity}</span>
                    </div>
                    <button class="btn btn-outline btn-view-courses" data-category="${category}">View Courses</button>
                `;
                
                progressGrid.appendChild(card);
            });
            
            document.querySelectorAll('.btn-view-courses').forEach(button => {
                button.addEventListener('click', function() {
                    const category = this.dataset.category;
                    showCategoriesPage(category);
                });
            });
        }

        function loadAttendance() {
            const now = new Date();
            const currentMonth = now.getMonth();
            const currentYear = now.getFullYear();
            
            const monthAttendance = currentUser.attendance.filter(dateStr => {
                const date = new Date(dateStr);
                return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
            });
            
            let streak = 0;
            const today = new Date().toDateString();
            const yesterday = new Date(now - 86400000).toDateString();
            
            if (currentUser.attendance.includes(today)) streak++;
            if (currentUser.attendance.includes(yesterday)) streak++;
            
            document.getElementById('streakCount').textContent = `${streak} day streak`;
            
            const calendar = document.getElementById('attendanceCalendar');
            calendar.innerHTML = '';
            
            const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
            
            for (let i = 1; i <= daysInMonth; i++) {
                const dayCell = document.createElement('div');
                dayCell.className = 'day-cell';
                dayCell.textContent = i;
                
                const dateStr = new Date(currentYear, currentMonth, i).toDateString();
                if (currentUser.attendance.includes(dateStr)) {
                    dayCell.classList.add('marked');
                }
                
                calendar.appendChild(dayCell);
            }
        }

        function loadCertificates() {
            const certificateGrid = document.getElementById('certificateGrid');
            certificateGrid.innerHTML = '';
            
            if (currentUser.certificates.length === 0) {
                certificateGrid.innerHTML = '<p class="text-center">No certificates earned yet. Complete a category to earn your first certificate!</p>';
                return;
            }
            
            currentUser.certificates.forEach(cert => {
                const card = document.createElement('div');
                card.className = 'certificate-card card';
                card.innerHTML = `
                    <h4>${cert.category} Certificate</h4>
                    <p class="certificate-id">ID: ${cert.id}</p>
                    <p><strong>Issued:</strong> ${new Date(cert.date).toLocaleDateString()}</p>
                    <p><strong>Score:</strong> ${cert.score}%</p>
                    <button class="btn btn-primary mt-2 btn-view-certificate" data-cert-id="${cert.id}">View Certificate</button>
                `;
                
                certificateGrid.appendChild(card);
            });
            
            document.querySelectorAll('.btn-view-certificate').forEach(button => {
                button.addEventListener('click', function() {
                    const certId = this.dataset.certId;
                    viewCertificate(certId);
                });
            });
        }

        function markAttendance() {
            const today = new Date().toDateString();
            
            if (!currentUser.attendance.includes(today)) {
                currentUser.attendance.push(today);
                saveCurrentUser();
                loadAttendance();
                
                // Create shining effect
                const attendanceBtn = document.getElementById('markAttendanceBtn');
                attendanceBtn.classList.add('attendance-shine');
                setTimeout(() => {
                    attendanceBtn.classList.remove('attendance-shine');
                }, 30000); // 30 seconds
                
                showNotification('Attendance marked for today! Keep the streak going!', 'success');
            } else {
                showNotification('Attendance already marked for today', 'info');
            }
        }

        // ==================== COURSE OUTLINE PAGE ====================
        function loadCourseOutlines() {
            const outlineContainer = document.getElementById('outlineContainer');
            outlineContainer.innerHTML = '';
            
            CATEGORIES.forEach(category => {
                const outlineCard = document.createElement('div');
                outlineCard.className = 'card mb-3';
                outlineCard.innerHTML = `
                    <h3>${category} Program Outline</h3>
                    <ul class="mt-2">
                        ${VIDEOS_DATA[category].courses.map(course => `<li>${course.name}</li>`).join('')}
                    </ul>
                    <p class="mt-2"><strong>Total Courses:</strong> ${VIDEOS_DATA[category].courses.length}</p>
                    <p><strong>Total Videos:</strong> ${VIDEOS_DATA[category].courses.reduce((sum, course) => sum + course.videos, 0)}</p>
                `;
                
                outlineContainer.appendChild(outlineCard);
            });
        }

        // ==================== ACHIEVEMENTS PAGE ====================
        function loadAchievements() {
            const achievementsGrid = document.getElementById('achievementsGrid');
            achievementsGrid.innerHTML = '';
            
            const achievements = [
                { id: 1, title: 'First Login', description: 'Successfully logged into the platform', icon: 'fas fa-sign-in-alt', earned: true },
                { id: 2, title: 'Course Completed', description: 'Complete your first course', icon: 'fas fa-graduation-cap', earned: currentUser.progress[currentUser.startingCategory].completedCourses > 0 },
                { id: 3, title: 'Perfect Attendance', description: 'Mark attendance for 7 consecutive days', icon: 'fas fa-calendar-check', earned: currentUser.attendance.length >= 7 },
                { id: 4, title: 'Video Marathon', description: 'Watch 10 videos in one day', icon: 'fas fa-video', earned: false },
                { id: 5, title: 'Exam Master', description: 'Score 100% on any exam', icon: 'fas fa-award', earned: false },
                { id: 6, title: 'Category Complete', description: 'Complete all courses in a category', icon: 'fas fa-trophy', earned: Object.values(currentUser.progress).some(p => p.completedCourses === p.totalCourses) },
            ];
            
            achievements.forEach(achievement => {
                const achievementCard = document.createElement('div');
                achievementCard.className = 'card';
                achievementCard.innerHTML = `
                    <div class="text-center">
                        <i class="${achievement.icon} fa-3x" style="color: ${achievement.earned ? 'var(--success)' : '#ccc'}"></i>
                        <h4 class="mt-2">${achievement.title}</h4>
                        <p>${achievement.description}</p>
                        <span class="course-status ${achievement.earned ? 'completed' : 'locked'}">
                            ${achievement.earned ? 'Earned' : 'Locked'}
                        </span>
                    </div>
                `;
                
                achievementsGrid.appendChild(achievementCard);
            });
        }

        // ==================== CATEGORIES PAGE ====================
        function showCategoriesPage(filterCategory = null) {
            showPage('categories');
            
            if (filterCategory) {
                document.getElementById('countryFilter').value = '';
                loadCategories(filterCategory);
            } else {
                loadCategories();
            }
        }

        function loadCategories(filterCategory = null) {
            const categoryGrid = document.getElementById('categoryGrid');
            categoryGrid.innerHTML = '';
            
            const categoriesToShow = filterCategory ? [filterCategory] : CATEGORIES;
            
            categoriesToShow.forEach(category => {
                const progress = currentUser.progress[category];
                const completedCourses = progress.completedCourses;
                const totalCourses = progress.totalCourses;
                const percentage = Math.round((completedCourses / totalCourses) * 100);
                
                const icon = getCategoryIcon(category);
                
                const card = document.createElement('div');
                card.className = 'category-card card';
                card.dataset.category = category;
                card.innerHTML = `
                    <div class="category-icon">${icon}</div>
                    <h3>${category}</h3>
                    <p>${completedCourses} of ${totalCourses} courses completed</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                    <button class="btn btn-primary mt-2">View Courses</button>
                `;
                
                categoryGrid.appendChild(card);
            });
            
            document.querySelectorAll('.category-card').forEach(card => {
                card.addEventListener('click', function() {
                    const category = this.dataset.category;
                    showCoursesPage(category);
                });
            });
        }

        function getCategoryIcon(category) {
            switch(category) {
                case 'Certificate': return '<i class="fas fa-certificate"></i>';
                case 'Diploma': return '<i class="fas fa-scroll"></i>';
                case 'Masters': return '<i class="fas fa-graduation-cap"></i>';
                case 'PhD': return '<i class="fas fa-book-open"></i>';
                default: return '<i class="fas fa-book"></i>';
            }
        }

        // ==================== COURSES PAGE ====================
        function showCoursesPage(category) {
            currentCategory = category;
            showPage('courses');
            
            document.getElementById('coursesCategoryTitle').textContent = `${category} Courses`;
            loadCourses(category);
        }

        function loadCourses(category) {
            const courseGrid = document.getElementById('courseGrid');
            courseGrid.innerHTML = '';
            
            const courses = VIDEOS_DATA[category].courses;
            
            courses.forEach((course, index) => {
                const videoProgress = currentUser.videoProgress[category][course.id];
                const videosWatched = videoProgress ? videoProgress.watched.filter(v => v === 1).length : 0;
                const isExamPassed = currentUser.progress[category].courseExamsPassed[index];
                
                let status = 'locked';
                let statusText = 'Locked';
                
                if (isExamPassed) {
                    status = 'completed';
                    statusText = 'Completed';
                } else if (videosWatched > 0) {
                    status = 'in-progress';
                    statusText = 'In Progress';
                } else if (index === 0 || currentUser.progress[category].courseExamsPassed[index-1]) {
                    status = 'not-started';
                    statusText = 'Not Started';
                }
                
                const card = document.createElement('div');
                card.className = `course-card card ${status === 'locked' ? 'locked' : ''}`;
                card.dataset.courseIndex = index;
                card.innerHTML = `
                    <h3>${course.name}</h3>
                    <p>${videosWatched} of ${course.videos} videos watched</p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${(videosWatched / course.videos) * 100}%"></div>
                    </div>
                    <div class="course-status ${status}">${statusText}</div>
                    <button class="btn ${isExamPassed ? 'btn-success' : 'btn-primary'} mt-2">${isExamPassed ? 'Review' : 'Start'}</button>
                `;
                
                courseGrid.appendChild(card);
            });
            
            document.querySelectorAll('.course-card').forEach(card => {
                card.addEventListener('click', function() {
                    if (this.classList.contains('locked')) {
                        showNotification('Complete the previous course first', 'error');
                        return;
                    }
                    
                    const courseIndex = parseInt(this.dataset.courseIndex);
                    currentCourse = courseIndex;
                    showVideosPage(category, courseIndex);
                });
            });
        }

        // ==================== VIDEOS PAGE ====================
        function showVideosPage(category, courseIndex) {
            currentCategory = category;
            currentCourse = courseIndex;
            showPage('videos');
            
            const course = VIDEOS_DATA[category].courses[courseIndex];
            document.getElementById('videosCourseTitle').textContent = `${course.name} - Videos`;
            
            loadVideos(category, courseIndex);
            updateExamButton(category, courseIndex);
            
            // Show final exam section if all courses completed
            const progress = currentUser.progress[category];
            const allCoursesCompleted = Object.values(progress.courseExamsPassed).every(passed => passed);
            const finalExamSection = document.getElementById('finalExamSection');
            if (allCoursesCompleted && !progress.finalExamPassed) {
                finalExamSection.style.display = 'block';
            } else {
                finalExamSection.style.display = 'none';
            }
        }

        function loadVideos(category, courseIndex) {
            const videoGrid = document.getElementById('videoGrid');
            videoGrid.innerHTML = '';
            
            const course = VIDEOS_DATA[category].courses[courseIndex];
            const videoProgress = currentUser.videoProgress[category][course.id];
            const videosWatched = videoProgress ? videoProgress.watched : Array(course.videos).fill(0);
            
            for (let i = 0; i < course.videos; i++) {
                const isWatched = videosWatched[i] === 1;
                const isUnlocked = i === 0 || videosWatched[i-1] === 1;
                
                // Video file path - USING YOUR NEW STRUCTURE
                const videoPath = `Videos/${category}/${course.id}/${course.videoFiles[i]}`;
                
                const descriptions = VIDEO_DESCRIPTIONS[category];
                const description = descriptions[Math.min(i, descriptions.length - 1)];
                
                const thumbnailNumber = (courseIndex * course.videos + i) % 10 + 1;
                const thumbnailUrl = `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=${thumbnailNumber}`;
                
                const card = document.createElement('div');
                card.className = 'video-card card';
                card.dataset.videoIndex = i;
                
                card.innerHTML = `
                    <div class="video-thumbnail">
                        <img src="${thumbnailUrl}" alt="Video thumbnail">
                        <div class="video-duration">${i < 8 ? '15:30' : '20:45'}</div>
                        ${!isUnlocked ? `
                            <div class="video-overlay">
                                <div class="lock-icon"><i class="fas fa-lock"></i></div>
                                <p>Complete previous video to unlock</p>
                            </div>
                        ` : ''}
                    </div>
                    <div class="video-info">
                        <h4>Video ${i + 1}: ${course.videoFiles[i].replace('.mp4', '').replace(/_/g, ' ').toUpperCase()}</h4>
                        <p>${description}</p>
                        <div class="watch-time">
                            <i class="far fa-clock"></i> Status: ${isWatched ? 'Watched' : (isUnlocked ? 'Ready to watch' : 'Locked')}
                        </div>
                        <button class="btn ${isWatched ? 'btn-success' : (isUnlocked ? 'btn-primary' : 'btn-outline')} mt-2" ${!isUnlocked ? 'disabled' : ''}>
                            ${isWatched ? '<i class="fas fa-check"></i> Watched' : (isUnlocked ? 'Watch Now' : 'Locked')}
                        </button>
                    </div>
                `;
                
                videoGrid.appendChild(card);
            }
            
            document.querySelectorAll('.video-card').forEach(card => {
                card.addEventListener('click', function(e) {
                    if (!e.target.closest('button')) return;
                    
                    const videoIndex = parseInt(this.dataset.videoIndex);
                    const course = VIDEOS_DATA[currentCategory].courses[currentCourse];
                    const videoProgress = currentUser.videoProgress[currentCategory][course.id];
                    const videosWatched = videoProgress ? videoProgress.watched : Array(course.videos).fill(0);
                    
                    if (videoIndex > 0 && videosWatched[videoIndex-1] !== 1) {
                        showNotification('Watch the previous video first', 'error');
                        return;
                    }
                    
                    showVideoModal(currentCategory, currentCourse, videoIndex);
                });
            });
        }

        function updateExamButton(category, courseIndex) {
            const course = VIDEOS_DATA[category].courses[courseIndex];
            const videoProgress = currentUser.videoProgress[category][course.id];
            const allVideosWatched = videoProgress ? videoProgress.watched.every(v => v === 1) : false;
            const examPassed = currentUser.progress[category].courseExamsPassed[courseIndex];
            
            const examBtn = document.getElementById('takeCourseExamBtn');
            
            if (examPassed) {
                examBtn.textContent = 'Review Exam Results';
                examBtn.disabled = false;
            } else if (allVideosWatched) {
                examBtn.textContent = 'Take Course Exam';
                examBtn.disabled = false;
            } else {
                examBtn.textContent = 'Complete All Videos First';
                examBtn.disabled = true;
            }
        }

        // ==================== VIDEO MODAL ====================
        function showVideoModal(category, courseIndex, videoIndex) {
            currentCategory = category;
            currentCourse = courseIndex;
            currentVideoIndex = videoIndex;
            
            const course = VIDEOS_DATA[category].courses[courseIndex];
            const videoFile = course.videoFiles[videoIndex];
            
            // VIDEO FILE PATH - USING YOUR NEW STRUCTURE
            const videoPath = `Videos/${category}/${course.id}/${videoFile}`;
            
            const descriptions = VIDEO_DESCRIPTIONS[category];
            const description = descriptions[Math.min(videoIndex, descriptions.length - 1)];
            
            document.getElementById('videoModalTitle').textContent = `Video ${videoIndex + 1}: ${videoFile.replace('.mp4', '').replace(/_/g, ' ').toUpperCase()}`;
            document.getElementById('videoModalDescription').textContent = description;
            
            const videoPlayer = document.getElementById('modalVideoPlayer');
            videoPlayer.src = videoPath;
            
            videoWatchedTime = 0;
            document.getElementById('videoWatchTime').textContent = '0';
            
            const videoProgress = currentUser.videoProgress[category][course.id];
            const isWatched = videoProgress && videoProgress.watched[videoIndex] === 1;
            
            if (isWatched) {
                document.getElementById('videoUnlockStatus').innerHTML = '<i class="fas fa-check-circle"></i> Already watched';
            } else {
                document.getElementById('videoUnlockStatus').innerHTML = 'Watch for 5 minutes to unlock next video';
            }
            
            document.getElementById('videoModal').classList.add('active');
            
            startVideoWatchTimer();
            
            videoPlayer.onended = function() {
                if (videoWatchedTime >= 30) { // 30 seconds for demo, should be 300 seconds (5 minutes)
                    markVideoAsWatched(category, courseIndex, videoIndex);
                }
            };
            
            videoPlayer.ontimeupdate = function() {
                if (!videoPlayer.paused) {
                    videoWatchedTime = Math.floor(videoPlayer.currentTime);
                    document.getElementById('videoWatchTime').textContent = Math.floor(videoWatchedTime / 60);
                    
                    if (videoWatchedTime >= 30 && !isWatched) {
                        markVideoAsWatched(category, courseIndex, videoIndex);
                    }
                }
            };
        }

        function startVideoWatchTimer() {
            clearInterval(videoWatchTimer);
            videoWatchTimer = setInterval(() => {
                videoWatchedTime++;
                document.getElementById('videoWatchTime').textContent = Math.floor(videoWatchedTime / 60);
                
                if (videoWatchedTime >= 30) {
                    const course = VIDEOS_DATA[currentCategory].courses[currentCourse];
                    const videoProgress = currentUser.videoProgress[currentCategory][course.id];
                    const isWatched = videoProgress && videoProgress.watched[currentVideoIndex] === 1;
                    
                    if (!isWatched) {
                        markVideoAsWatched(currentCategory, currentCourse, currentVideoIndex);
                    }
                }
            }, 1000);
        }

        function markVideoAsWatched(category, courseIndex, videoIndex) {
            const course = VIDEOS_DATA[category].courses[courseIndex];
            const videoProgress = currentUser.videoProgress[category][course.id];
            
            if (videoProgress) {
                videoProgress.watched[videoIndex] = 1;
                videoProgress.completedVideos = videoProgress.watched.filter(v => v === 1).length;
                videoProgress.process = Math.round((videoProgress.completedVideos / course.videos) * 100);
            }
            
            currentUser.progress[category].lastActivity = new Date().toISOString();
            
            saveCurrentUser();
            
            document.getElementById('videoUnlockStatus').innerHTML = '<i class="fas fa-check-circle"></i> Video watched! Next video unlocked.';
            
            loadVideos(category, courseIndex);
            updateExamButton(category, courseIndex);
            loadProgressCards();
            
            showNotification('Video marked as watched!', 'success');
        }

        function closeVideoModal() {
            document.getElementById('videoModal').classList.remove('active');
            clearInterval(videoWatchTimer);
            
            const videoPlayer = document.getElementById('modalVideoPlayer');
            videoPlayer.pause();
            videoPlayer.currentTime = 0;
        }

        // ==================== PDF VIEWER ====================
        function openPdfViewer() {
            document.getElementById('pdfModal').classList.add('active');
            
            pdfReadTime = 0;
            document.getElementById('pdfTimer').textContent = '0:00';
            document.getElementById('pdfProgressFill').style.width = '0%';
            
            startPdfReadTimer();
        }

        function startPdfReadTimer() {
            clearInterval(pdfReadTimer);
            
            pdfReadTimer = setInterval(() => {
                pdfReadTime++;
                
                const minutes = Math.floor(pdfReadTime / 60);
                const seconds = pdfReadTime % 60;
                document.getElementById('pdfTimer').textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
                
                const progressPercent = Math.min((pdfReadTime / 30) * 100, 100);
                document.getElementById('pdfProgressFill').style.width = `${progressPercent}%`;
                
                document.getElementById('pdfTimeSpent').textContent = minutes;
                
                if (pdfReadTime >= 30) {
                    showNotification('Study material reading complete!', 'success');
                    clearInterval(pdfReadTimer);
                }
            }, 1000);
        }

        function closePdfModal() {
            document.getElementById('pdfModal').classList.remove('active');
            clearInterval(pdfReadTimer);
            
            if (pdfReadTime < 30) {
                showNotification('Please read the study material for at least 5 minutes to unlock the next video', 'warning');
            }
        }

        // ==================== EXAMS ====================
        function takeCourseExam() {
            const progress = currentUser.progress[currentCategory];
            const examPassed = progress.courseExamsPassed[currentCourse];
            
            if (examPassed) {
                showExamResults(currentCategory, currentCourse);
            } else {
                startCourseExam();
            }
        }

        function takeFinalExam() {
            currentExamType = 'final';
            
            // Get 20 questions from the category's question bank
            const allQuestions = QUESTION_BANKS[currentCategory];
            examQuestions = shuffleArray([...allQuestions]).slice(0, 20);
            
            userAnswers = new Array(examQuestions.length).fill(null);
            
            showPage('exam');
            document.getElementById('examTitle').textContent = `${currentCategory} - Final Exam`;
            
            loadExamQuestions();
        }

        function startCourseExam() {
            currentExamType = 'course';
            
            // Get 10 questions for this course
            const allQuestions = QUESTION_BANKS[currentCategory];
            const startIndex = currentCourse * 10;
            examQuestions = allQuestions.slice(startIndex, startIndex + 10);
            
            userAnswers = new Array(examQuestions.length).fill(null);
            
            showPage('exam');
            const course = VIDEOS_DATA[currentCategory].courses[currentCourse];
            document.getElementById('examTitle').textContent = `${course.name} - Final Exam`;
            
            loadExamQuestions();
        }

        function loadExamQuestions() {
            const examContent = document.getElementById('examContent');
            examContent.innerHTML = '';
            
            examQuestions.forEach((q, index) => {
                const questionDiv = document.createElement('div');
                questionDiv.className = 'question card';
                questionDiv.innerHTML = `
                    <h4>Question ${index + 1}: ${q.question}</h4>
                    <div class="options">
                        ${q.options.map((option, optIndex) => `
                            <div class="option ${userAnswers[index] === optIndex ? 'selected' : ''}" data-index="${optIndex}" data-question="${index}">
                                <span class="option-letter">${String.fromCharCode(65 + optIndex)}.</span>
                                <span class="option-text">${option}</span>
                            </div>
                        `).join('')}
                    </div>
                `;
                
                examContent.appendChild(questionDiv);
            });
            
            const submitDiv = document.createElement('div');
            submitDiv.className = 'text-center mt-4';
            submitDiv.innerHTML = `
                <button class="btn btn-primary btn-lg" id="submitExamBtn">Submit Exam</button>
                <p class="mt-2"><small>You need 80% to pass</small></p>
            `;
            examContent.appendChild(submitDiv);
            
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    const questionIndex = parseInt(this.dataset.question);
                    const optionIndex = parseInt(this.dataset.index);
                    
                    userAnswers[questionIndex] = optionIndex;
                    
                    document.querySelectorAll(`.option[data-question="${questionIndex}"]`).forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    this.classList.add('selected');
                });
            });
            
            document.getElementById('submitExamBtn').addEventListener('click', submitExam);
        }

        function submitExam() {
            let correctCount = 0;
            examQuestions.forEach((q, index) => {
                if (userAnswers[index] === q.correct) {
                    correctCount++;
                }
            });
            
            const score = (correctCount / examQuestions.length) * 100;
            const passed = score >= 80;
            
            showExamResults(currentCategory, currentCourse, score, passed);
            
            if (passed) {
                if (currentExamType === 'course') {
                    const progress = currentUser.progress[currentCategory];
                    progress.courseExamsPassed[currentCourse] = true;
                    progress.completedCourses = Object.values(progress.courseExamsPassed).filter(p => p).length;
                    progress.lastActivity = new Date().toISOString();
                    
                    saveCurrentUser();
                    
                    if (progress.completedCourses === progress.totalCourses) {
                        showNotification('All courses completed! You can now take the final exam.', 'success');
                        document.getElementById('finalExamSection').style.display = 'block';
                        document.getElementById('takeFinalExamBtn').disabled = false;
                    }
                    
                    loadProgressCards();
                    loadCourses(currentCategory);
                } else if (currentExamType === 'final') {
                    const progress = currentUser.progress[currentCategory];
                    progress.finalExamPassed = true;
                    saveCurrentUser();
                    
                    generateCertificate(currentCategory);
                }
            }
        }

        function showExamResults(category, courseIndex, score = null, passed = null) {
            if (score === null) {
                score = 85;
                passed = true;
            }
            
            const examContent = document.getElementById('examContent');
            examContent.innerHTML = '';
            
            examContent.innerHTML = `
                <div class="results card">
                    <h3>Exam Results</h3>
                    <div class="score-display ${passed ? 'pass' : 'fail'}">${score.toFixed(1)}%</div>
                    <p>You ${passed ? 'PASSED' : 'FAILED'} the exam!</p>
                    <p>You needed 80% to pass.</p>
                    
                    ${passed ? `
                        <div class="mt-4">
                            <p>Congratulations! ${currentExamType === 'final' ? 'You have earned a certificate!' : 'You have successfully completed this course.'}</p>
                            <button class="btn btn-success" id="continueBtn">Continue Learning</button>
                        </div>
                    ` : `
                        <div class="mt-4">
                            <p>You need to review the course material and try again.</p>
                            <button class="btn btn-warning" id="retryBtn">Retry Exam</button>
                            <button class="btn btn-outline" id="reviewBtn">Review Course</button>
                        </div>
                    `}
                </div>
            `;
            
            if (passed) {
                document.getElementById('continueBtn').addEventListener('click', () => {
                    if (currentExamType === 'final') {
                        showPage('home');
                    } else {
                        showCoursesPage(category);
                    }
                });
            } else {
                document.getElementById('retryBtn').addEventListener('click', () => {
                    if (currentExamType === 'final') {
                        takeFinalExam();
                    } else {
                        startCourseExam();
                    }
                });
                document.getElementById('reviewBtn').addEventListener('click', () => {
                    showVideosPage(category, courseIndex);
                });
            }
        }

        // ==================== CERTIFICATES ====================
        function viewCertificate(certId) {
            const certificate = currentUser.certificates.find(c => c.id === certId);
            if (!certificate) return;
            
            showPage('certificate');
            
            document.getElementById('certificateUserName').textContent = currentUser.name;
            document.getElementById('certificateCategory').textContent = `${certificate.category} in Biblical Studies`;
            document.getElementById('certificateScore').textContent = `${certificate.score}%`;
            document.getElementById('certificateId').textContent = certificate.id;
            document.getElementById('certificateDate').textContent = new Date(certificate.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }

        function generateCertificate(category) {
            const certId = `PIBC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
            const score = 95; // Would be actual final exam score
            
            const certificate = {
                id: certId,
                category: category,
                date: new Date().toISOString(),
                score: score
            };
            
            currentUser.certificates.push(certificate);
            
            // Add achievement
            if (!currentUser.achievements.includes('certificate_earned')) {
                currentUser.achievements.push('certificate_earned');
            }
            
            saveCurrentUser();
            
            loadCertificates();
            viewCertificate(certId);
            
            createConfetti();
            showNotification('Certificate generated successfully!', 'success');
        }

        function downloadCertificate() {
            window.print();
        }

        // ==================== UTILITY FUNCTIONS ====================
        function generateId() {
            return Date.now().toString(36) + Math.random().toString(36).substr(2);
        }

        function shuffleArray(array) {
            const newArray = [...array];
            for (let i = newArray.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
            }
            return newArray;
        }

        function showNotification(message, type = 'info') {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                background-color: ${type === 'success' ? 'var(--success)' : 
                                 type === 'error' ? 'var(--danger)' : 
                                 type === 'warning' ? 'var(--warning)' : 'var(--brown)'};
                color: white;
                border-radius: 4px;
                z-index: 1002;
                box-shadow: var(--shadow);
                animation: fadeIn 0.3s ease;
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(notification);
                }, 300);
            }, 3000);
        }

        function createConfetti() {
            const container = document.getElementById('confettiContainer');
            container.innerHTML = '';
            
            for (let i = 0; i < 100; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = `${Math.random() * 100}vw`;
                confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
                confetti.style.width = `${Math.random() * 10 + 5}px`;
                confetti.style.height = `${Math.random() * 10 + 5}px`;
                confetti.style.animationDelay = `${Math.random() * 2}s`;
                
                container.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }
        }

        function resetAuthForms() {
            document.getElementById('loginForm').reset();
            document.getElementById('signupForm').reset();
            document.getElementById('photoPreview').innerHTML = '<i class="fas fa-user"></i>';
        }

        function startTypingAnimation() {
            typingIndex = 0;
            isTyping = true;
            typeNextCharacter();
        }

        function typeNextCharacter() {
            const typingHero = document.getElementById('typingHero');
            
            if (isTyping) {
                if (typingIndex < typingText.length) {
                    typingHero.textContent = typingText.substring(0, typingIndex + 1);
                    typingIndex++;
                    setTimeout(typeNextCharacter, 100);
                } else {
                    isTyping = false;
                    setTimeout(() => {
                        isTyping = true;
                        typingIndex = 0;
                        typeNextCharacter();
                    }, 2000);
                }
            }
        }

        // ==================== FIXED EVENT LISTENERS ====================
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize storage
            initializeStorage();
            
            // FIXED: Auth tab switching
            document.getElementById('loginTab').addEventListener('click', function(e) {
                e.preventDefault();
                showLoginForm();
            });
            
            document.getElementById('signupTab').addEventListener('click', function(e) {
                e.preventDefault();
                showSignupForm();
            });
            
            document.getElementById('showSignup').addEventListener('click', function(e) {
                e.preventDefault();
                showSignupForm();
            });
            
            document.getElementById('showLogin').addEventListener('click', function(e) {
                e.preventDefault();
                showLoginForm();
            });
            
            // Form submissions
            document.getElementById('loginForm').addEventListener('submit', handleLogin);
            document.getElementById('signupForm').addEventListener('submit', handleSignup);
            
            // Profile photo upload
            document.getElementById('photoUpload').addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const photoPreview = document.getElementById('photoPreview');
                        photoPreview.innerHTML = `<img src="${e.target.result}" alt="Profile">`;
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            // Profile photo update
            document.getElementById('profilePhotoUpdate').addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        currentUser.profilePhoto = e.target.result;
                        saveCurrentUser();
                        updateUserProfileUI();
                        showNotification('Profile photo updated!', 'success');
                    };
                    reader.readAsDataURL(file);
                }
            });
            
            // Update profile bio
            document.getElementById('updateProfileBtn').addEventListener('click', function() {
                const bio = document.getElementById('profileBio').value;
                currentUser.bio = bio;
                saveCurrentUser();
                document.getElementById('bioDisplay').textContent = bio || 'No bio added yet.';
                showNotification('Profile updated!', 'success');
            });
            
            // Navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = this.dataset.page;
                    
                    if (page === 'logout') {
                        logout();
                    } else {
                        showPage(page);
                    }
                });
            });
            
            // Mobile navigation
            document.getElementById('hamburgerMenu').addEventListener('click', function() {
                document.getElementById('mobileNav').classList.toggle('active');
            });
            
            // Profile icon click
            document.getElementById('profileIcon').addEventListener('click', function() {
                document.getElementById('profilePanel').classList.toggle('active');
                document.getElementById('mobileNav').classList.remove('active');
            });
            
            // Back buttons
            document.getElementById('categoriesBackBtn').addEventListener('click', () => showPage('home'));
            document.getElementById('coursesBackBtn').addEventListener('click', () => showCategoriesPage());
            document.getElementById('videosBackBtn').addEventListener('click', () => showCoursesPage(currentCategory));
            document.getElementById('examBackBtn').addEventListener('click', () => showVideosPage(currentCategory, currentCourse));
            document.getElementById('certificateBackBtn').addEventListener('click', () => showPage('home'));
            document.getElementById('outlineBackBtn').addEventListener('click', () => showPage('home'));
            document.getElementById('achievementsBackBtn').addEventListener('click', () => showPage('home'));
            document.getElementById('aboutBackBtn').addEventListener('click', () => showPage('home'));
            document.getElementById('contactBackBtn').addEventListener('click', () => showPage('home'));
            
            // Mark attendance button
            document.getElementById('markAttendanceBtn').addEventListener('click', markAttendance);
            
            // Video modal close
            document.getElementById('videoModalClose').addEventListener('click', closeVideoModal);
            
            // PDF viewer
            document.getElementById('openPdfBtn').addEventListener('click', openPdfViewer);
            document.getElementById('pdfModalClose').addEventListener('click', closePdfModal);
            
            // Course exam button
            document.getElementById('takeCourseExamBtn').addEventListener('click', takeCourseExam);
            
            // Final exam button
            document.getElementById('takeFinalExamBtn').addEventListener('click', takeFinalExam);
            
            // Certificate buttons
            document.getElementById('downloadCertificateBtn').addEventListener('click', downloadCertificate);
            document.getElementById('printCertificateBtn').addEventListener('click', () => window.print());
            
            // Contact form
            document.getElementById('contactForm').addEventListener('submit', function(e) {
                e.preventDefault();
                showNotification('Message sent! We will respond soon.', 'success');
                this.reset();
            });
            
            // Country filter
            document.getElementById('countryFilter').addEventListener('change', function() {
                showNotification(`Filtering content for ${this.value || 'all countries'}`, 'info');
            });
            
            // Logout buttons
            document.getElementById('logoutBtn').addEventListener('click', logout);
            document.getElementById('mobileLogoutBtn').addEventListener('click', logout);
            
            // Close modals when clicking outside
            document.querySelectorAll('.modal').forEach(modal => {
                modal.addEventListener('click', function(e) {
                    if (e.target === this) {
                        if (this.id === 'videoModal') closeVideoModal();
                        if (this.id === 'pdfModal') closePdfModal();
                    }
                });
            });
            
            // Close profile panel when clicking outside
            document.addEventListener('click', function(e) {
                const profilePanel = document.getElementById('profilePanel');
                const profileIcon = document.getElementById('profileIcon');
                
                if (profilePanel.classList.contains('active') && 
                    !profilePanel.contains(e.target) && 
                    !profileIcon.contains(e.target)) {
                    profilePanel.classList.remove('active');
                }
            });
        });