// Application State
window.appState = {
    currentUser: {
        name: "Alex Student",
        email: "alex@campus.edu", 
        studentId: "CS2025001",
        joinDate: "2025-01-15",
        avatar: "https://via.placeholder.com/150/4A90E2/FFFFFF?text=AS",
        streak: 5,
        achievements: 2
    },
    courses: [
        {
            id: "cs101",
            title: "Introduction to Computer Science",
            description: "Learn the fundamentals of computer science including programming, algorithms, and data structures.",
            instructor: "Prof. Smith",
            duration: "12 weeks",
            lectures: [
                {
                    id: "lecture1",
                    title: "Introduction to Programming",
                    content: "Programming is the process of creating instructions for computers to follow. In this lecture, we'll explore the basics of programming concepts, variables, and data types. We'll start with understanding what programming languages are and how they enable us to communicate with computers. This comprehensive introduction covers fundamental concepts that apply to all programming languages.",
                    videoUrl: "https://www.youtube.com/watch?v=zOjov-2OZ0E",
                    videoTitle: "Introduction to Programming and Computer Science - freeCodeCamp",
                    audioUrl: "https://www.soundjay.com/misc/sounds-790.mp3",
                    duration: "2 hours",
                    completed: false
                },
                {
                    id: "lecture2", 
                    title: "Variables and Data Types",
                    content: "Variables are containers for storing data values. Different programming languages have different ways of declaring variables and different built-in data types. In this lecture from MIT, we'll explore common data types like integers, strings, booleans, and arrays. You'll learn how to declare variables, assign values, and understand the concept of type safety.",
                    videoUrl: "https://www.youtube.com/watch?v=xAcTmDO6NTI",
                    videoTitle: "MIT - Introduction to CS and Programming Using Python",
                    audioUrl: "https://www.soundjay.com/misc/sounds-791.mp3",
                    duration: "1 hour",
                    completed: false
                },
                {
                    id: "lecture3",
                    title: "Control Structures and Logic",
                    content: "Control structures allow you to control the flow of your program's execution. We'll cover if statements, loops, and other control flow mechanisms that make programming powerful and flexible. This MIT lecture provides deep insights into computational thinking.",
                    videoUrl: "https://www.youtube.com/watch?v=k6U-i4gXkLM",
                    videoTitle: "MIT 6.00 Introduction to Computer Science - Control Structures",
                    audioUrl: "https://www.soundjay.com/misc/sounds-792.mp3",
                    duration: "53 minutes",
                    completed: false
                }
            ],
            quizzes: [
                {
                    id: "quiz1",
                    title: "Programming Basics Quiz",
                    questions: [
                        {
                            question: "What is a variable in programming?",
                            options: ["A container for data", "A type of loop", "A function", "An operator"],
                            correct: 0
                        },
                        {
                            question: "Which data type stores whole numbers?",
                            options: ["String", "Float", "Integer", "Boolean"],
                            correct: 2
                        },
                        {
                            question: "What does an if statement do?",
                            options: ["Repeats code", "Makes decisions", "Stores data", "Prints output"],
                            correct: 1
                        }
                    ]
                }
            ],
            enrolled: true,
            progress: 25
        },
        {
            id: "math101",
            title: "Calculus I",
            description: "Introduction to differential and integral calculus with applications in science and engineering.",
            instructor: "Prof. Johnson",
            duration: "16 weeks",
            lectures: [
                {
                    id: "lecture1",
                    title: "Limits and Continuity",
                    content: "A limit describes the behavior of a function as its input approaches a particular value. Understanding limits is fundamental to calculus and forms the foundation for derivatives and integrals. This lecture provides a comprehensive introduction to the concept of limits.",
                    videoUrl: "https://www.youtube.com/watch?v=56g7OwHihqY",
                    videoTitle: "Introduction to Calculus - Limits and Continuity",
                    audioUrl: "https://www.soundjay.com/misc/sounds-793.mp3",
                    duration: "2 hours",
                    completed: false
                },
                {
                    id: "lecture2",
                    title: "Introduction to Derivatives",
                    content: "Derivatives measure how a function changes as its input changes. This concept is crucial for understanding rates of change, optimization, and many real-world applications. We'll explore the geometric and algebraic interpretations of derivatives.",
                    videoUrl: "https://www.youtube.com/watch?v=jHPr-CuvHhs",
                    videoTitle: "Khan Academy - Introduction to Derivatives",
                    audioUrl: "https://www.soundjay.com/misc/sounds-794.mp3",
                    duration: "65 min",
                    completed: false
                }
            ],
            quizzes: [
                {
                    id: "quiz1",
                    title: "Calculus Fundamentals Quiz",
                    questions: [
                        {
                            question: "What does a limit represent?",
                            options: ["Maximum value", "Behavior as input approaches a value", "Minimum value", "Average value"],
                            correct: 1
                        },
                        {
                            question: "What is the derivative of x²?",
                            options: ["x", "2x", "x²", "2"],
                            correct: 1
                        }
                    ]
                }
            ],
            enrolled: false,
            progress: 0
        },
        {
            id: "phys101",
            title: "Physics I - Mechanics",
            description: "Classical mechanics covering motion, forces, energy, and momentum.",
            instructor: "Prof. Brown",
            duration: "14 weeks",
            lectures: [
                {
                    id: "lecture1",
                    title: "Newton's Laws of Motion",
                    content: "Newton's three laws of motion form the foundation of classical mechanics. These laws describe the relationship between forces acting on a body and its motion due to those forces. Understanding these principles is essential for all of physics.",
                    videoUrl: "https://www.youtube.com/watch?v=xND0t1pr3KY",
                    videoTitle: "Physics - Newton's Laws of Motion Explained",
                    audioUrl: "https://www.soundjay.com/misc/sounds-795.mp3",
                    duration: "55 min",
                    completed: false
                }
            ],
            quizzes: [
                {
                    id: "quiz1",
                    title: "Newton's Laws Quiz",
                    questions: [
                        {
                            question: "What is Newton's first law also known as?",
                            options: ["Law of acceleration", "Law of inertia", "Law of gravity", "Law of motion"],
                            correct: 1
                        }
                    ]
                }
            ],
            enrolled: false,
            progress: 0
        }
    ],
    settings: {
        theme: 'light',
        language: 'English',
        videoQuality: 'Auto',
        emailNotifications: true,
        soundEffects: true,
        offlineSync: false
    },
    polls: [
        {
            id: "poll1",
            question: "What programming language would you like to learn next?",
            options: ["Python", "JavaScript", "Java", "C++"],
            votes: [25, 18, 12, 8],
            totalVotes: 63
        },
        {
            id: "poll2",
            question: "How do you prefer to learn new concepts?",
            options: ["Video lectures", "Reading materials", "Hands-on practice", "Group discussions"],
            votes: [35, 15, 28, 12],
            totalVotes: 90
        }
    ],
    currentLecture: null,
    currentCourse: null,
    currentQuiz: null,
    currentQuestionIndex: 0,
    quizAnswers: []
};

// Function to convert YouTube URL to embed URL
function getYouTubeEmbedUrl(url) {
    const videoId = extractVideoId(url);
    return `https://www.youtube.com/embed/${videoId}`;
}

function extractVideoId(url) {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : '';
}

// Global functions that need to be available immediately
window.showSection = function(sectionName) {
    console.log('Switching to section:', sectionName);
    
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Update navigation active states
        document.querySelectorAll('.nav-btn, .sidebar-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Set active state for both header and sidebar navigation
        document.querySelectorAll(`[data-section="${sectionName}"]`).forEach(btn => {
            btn.classList.add('active');
        });
        
        // Re-render section if needed
        switch(sectionName) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'courses':
                renderCourses();
                break;
            case 'videos':
                renderVideos();
                break;
            case 'profile':
                renderProfile();
                break;
            case 'settings':
                renderSettings();
                break;
        }
    }
};

window.openVideoModal = function(courseId, lectureId) {
    console.log('Opening video modal for:', courseId, lectureId);
    
    const course = appState.courses.find(c => c.id === courseId);
    const lecture = course?.lectures.find(l => l.id === lectureId);
    
    if (!lecture) {
        console.error('Lecture not found:', courseId, lectureId);
        return;
    }
    
    appState.currentLecture = { courseId, lectureId };
    
    const modal = document.getElementById('video-modal');
    const title = document.getElementById('video-modal-title');
    const video = document.getElementById('lecture-video');
    const notes = document.getElementById('lecture-notes');
    const duration = document.getElementById('lecture-duration');
    const source = document.getElementById('lecture-source');
    
    if (title) title.textContent = lecture.title;
    if (video) {
        const embedUrl = getYouTubeEmbedUrl(lecture.videoUrl);
        video.src = embedUrl;
    }
    if (notes) notes.textContent = lecture.content;
    if (duration) duration.textContent = lecture.duration;
    if (source) source.textContent = lecture.videoTitle || 'YouTube Educational Content';
    
    if (modal) modal.classList.remove('hidden');
};

window.closeVideoModal = function() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('lecture-video');
    
    if (video) video.src = '';
    if (modal) modal.classList.add('hidden');
};

window.downloadVideo = function() {
    if (!appState.currentLecture) return;
    
    const course = appState.courses.find(c => c.id === appState.currentLecture.courseId);
    const lecture = course?.lectures.find(l => l.id === appState.currentLecture.lectureId);
    
    if (!lecture) return;
    
    // Show download modal
    const downloadModal = document.getElementById('download-modal');
    const videoTitle = document.getElementById('download-video-title');
    const videoSource = document.getElementById('download-video-source');
    
    if (videoTitle) videoTitle.textContent = lecture.title;
    if (videoSource) videoSource.textContent = lecture.videoTitle || 'YouTube';
    
    if (downloadModal) downloadModal.classList.remove('hidden');
};

window.openOriginalVideo = function() {
    if (!appState.currentLecture) return;
    
    const course = appState.courses.find(c => c.id === appState.currentLecture.courseId);
    const lecture = course?.lectures.find(l => l.id === appState.currentLecture.lectureId);
    
    if (lecture && lecture.videoUrl) {
        window.open(lecture.videoUrl, '_blank');
    }
};

window.copyVideoLink = function() {
    if (!appState.currentLecture) return;
    
    const course = appState.courses.find(c => c.id === appState.currentLecture.courseId);
    const lecture = course?.lectures.find(l => l.id === appState.currentLecture.lectureId);
    
    if (lecture && lecture.videoUrl) {
        navigator.clipboard.writeText(lecture.videoUrl).then(() => {
            alert('Video link copied to clipboard!');
        }).catch(() => {
            // Fallback for browsers that don't support clipboard API
            const textArea = document.createElement('textarea');
            textArea.value = lecture.videoUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Video link copied to clipboard!');
        });
    }
};

window.closeDownloadModal = function() {
    const modal = document.getElementById('download-modal');
    if (modal) modal.classList.add('hidden');
};

window.saveProfileName = function() {
    const nameInput = document.getElementById('profile-name');
    if (nameInput) {
        const newName = nameInput.value.trim();
        if (newName) {
            appState.currentUser.name = newName;
            const sidebarName = document.getElementById('sidebar-user-name');
            if (sidebarName) sidebarName.textContent = newName;
            saveToStorage();
            alert('Profile name updated successfully!');
        }
    }
};

window.changeTheme = function(theme) {
    appState.settings.theme = theme;
    document.documentElement.setAttribute('data-color-scheme', theme);
    saveToStorage();
    console.log('Theme changed to:', theme);
};

window.enrollInCourse = function(courseId) {
    const course = appState.courses.find(c => c.id === courseId);
    if (course) {
        course.enrolled = true;
        saveToStorage();
        renderCourses();
        updateStats();
        alert(`Successfully enrolled in ${course.title}!`);
    }
};

window.openCourseModal = function(courseId) {
    const course = appState.courses.find(c => c.id === courseId);
    if (!course) return;

    appState.currentCourse = course;
    
    const modal = document.getElementById('course-modal');
    const title = document.getElementById('modal-course-title');
    const content = document.getElementById('modal-course-content');
    
    if (title) title.textContent = course.title;
    
    if (content) {
        content.innerHTML = `
            <div class="course-details">
                <p><strong>Instructor:</strong> ${course.instructor}</p>
                <p><strong>Duration:</strong> ${course.duration}</p>
                <p><strong>Progress:</strong> ${course.progress}%</p>
                <p>${course.description}</p>
            </div>
            
            <div class="course-lectures">
                <h3>Lectures</h3>
                ${course.lectures.map((lecture, index) => `
                    <div class="lecture-item ${lecture.completed ? 'completed' : ''}" 
                         onclick="openLecture('${courseId}', '${lecture.id}')">
                        <div>
                            <h4 class="lecture-title">${lecture.title}</h4>
                            <p>${lecture.duration} • ${lecture.videoTitle || 'Educational Video'}</p>
                        </div>
                        <span class="lecture-status ${lecture.completed ? 'status-completed' : 'status-locked'}">
                            ${lecture.completed ? 'Completed' : index === 0 || course.lectures[index - 1]?.completed ? 'Available' : 'Locked'}
                        </span>
                    </div>
                `).join('')}
            </div>
            
            <div class="course-quizzes">
                <h3>Quizzes</h3>
                ${course.quizzes.map(quiz => `
                    <div class="lecture-item" onclick="startQuiz('${courseId}', '${quiz.id}')">
                        <div>
                            <h4 class="lecture-title">${quiz.title}</h4>
                            <p>${quiz.questions.length} questions</p>
                        </div>
                        <button class="btn btn--sm btn--primary">Take Quiz</button>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    if (modal) modal.classList.remove('hidden');
};

window.markLectureComplete = function() {
    if (!appState.currentLecture) return;
    
    const course = appState.courses.find(c => c.id === appState.currentLecture.courseId);
    const lecture = course?.lectures.find(l => l.id === appState.currentLecture.lectureId);
    
    if (lecture) {
        lecture.completed = true;
        
        // Update course progress
        const completedLectures = course.lectures.filter(l => l.completed).length;
        course.progress = Math.round((completedLectures / course.lectures.length) * 100);
        
        saveToStorage();
        updateStats();
        closeVideoModal();
        
        alert('Lecture marked as complete!');
    }
};

window.openLecture = function(courseId, lectureId) {
    closeModal();
    openVideoModal(courseId, lectureId);
};

window.previousLecture = function() {
    if (!appState.currentLecture) return;
    
    const course = appState.courses.find(c => c.id === appState.currentLecture.courseId);
    if (!course) return;
    
    const currentIndex = course.lectures.findIndex(l => l.id === appState.currentLecture.lectureId);
    if (currentIndex > 0) {
        const prevLecture = course.lectures[currentIndex - 1];
        openVideoModal(appState.currentLecture.courseId, prevLecture.id);
    }
};

window.nextLecture = function() {
    if (!appState.currentLecture) return;
    
    const course = appState.courses.find(c => c.id === appState.currentLecture.courseId);
    if (!course) return;
    
    const currentIndex = course.lectures.findIndex(l => l.id === appState.currentLecture.lectureId);
    if (currentIndex < course.lectures.length - 1) {
        const nextLec = course.lectures[currentIndex + 1];
        openVideoModal(appState.currentLecture.courseId, nextLec.id);
    }
};

window.startQuiz = function(courseId, quizId = null) {
    const course = appState.courses.find(c => c.id === courseId);
    const quiz = quizId ? course?.quizzes.find(q => q.id === quizId) : course?.quizzes[0];
    
    if (!quiz) return;
    
    appState.currentQuiz = quiz;
    appState.currentQuestionIndex = 0;
    appState.quizAnswers = [];
    
    const modal = document.getElementById('quiz-modal');
    const title = document.getElementById('quiz-title');
    
    if (title) title.textContent = quiz.title;
    
    renderQuizQuestion();
    if (modal) modal.classList.remove('hidden');
};

window.selectAnswer = function(answerIndex) {
    // Clear previous selections
    document.querySelectorAll('.quiz-option').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Mark selected option
    event.target.classList.add('selected');
    
    // Store answer
    appState.quizAnswers[appState.currentQuestionIndex] = answerIndex;
    
    // Enable next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) nextBtn.disabled = false;
};

window.nextQuestion = function() {
    if (appState.currentQuestionIndex < appState.currentQuiz.questions.length - 1) {
        appState.currentQuestionIndex++;
        renderQuizQuestion();
    } else {
        finishQuiz();
    }
};

window.previousQuestion = function() {
    if (appState.currentQuestionIndex > 0) {
        appState.currentQuestionIndex--;
        renderQuizQuestion();
    }
};

window.closeModal = function() {
    const modal = document.getElementById('course-modal');
    if (modal) modal.classList.add('hidden');
};

window.closeQuizModal = function() {
    const modal = document.getElementById('quiz-modal');
    if (modal) modal.classList.add('hidden');
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Campus Learning Platform...');
    
    loadFromStorage();
    initializeNavigation();
    initializeTheme();
    
    // Render all sections
    renderDashboard();
    renderCourses();
    renderVideos();
    renderProfile();
    renderSettings();
    updateStats();
    
    console.log('App initialized successfully');
});

// Navigation initialization
function initializeNavigation() {
    console.log('Initializing navigation...');
    
    // Header navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const section = this.getAttribute('data-section');
            console.log('Header nav clicked:', section);
            showSection(section);
        });
    });

    // Sidebar navigation
    document.querySelectorAll('.sidebar-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const section = this.getAttribute('data-section');
            console.log('Sidebar nav clicked:', section);
            showSection(section);
        });
    });
    
    console.log('Navigation initialized');
}

// Theme management
function initializeTheme() {
    const savedTheme = appState.settings.theme || 'light';
    document.documentElement.setAttribute('data-color-scheme', savedTheme);
    
    // Set up theme select handler
    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
        themeSelect.value = savedTheme;
        themeSelect.addEventListener('change', function() {
            changeTheme(this.value);
        });
    }
}

// Dashboard rendering
function renderDashboard() {
    updateStats();
    renderRecentActivities();
}

function updateStats() {
    const enrolledCourses = appState.courses.filter(c => c.enrolled).length;
    const totalProgress = appState.courses
        .filter(c => c.enrolled)
        .reduce((sum, c) => sum + c.progress, 0);
    const avgCompletion = enrolledCourses > 0 ? Math.round(totalProgress / enrolledCourses) : 0;

    const elements = {
        'enrolled-courses': enrolledCourses,
        'completion-rate': `${avgCompletion}%`,
        'achievements-count': appState.currentUser.achievements,
        'streak-count': appState.currentUser.streak,
        'sidebar-user-name': appState.currentUser.name
    };

    Object.entries(elements).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
    });
}

function renderRecentActivities() {
    const activitiesContainer = document.getElementById('recent-activities');
    if (!activitiesContainer) return;
    
    const activities = [
        {
            icon: "📖",
            text: `Enrolled in "${appState.courses.find(c => c.enrolled)?.title || 'Computer Science'}"`,
            time: "2 hours ago"
        },
        {
            icon: "🎯",
            text: "Completed first quiz with 85% score",
            time: "1 day ago"
        },
        {
            icon: "⚡",
            text: "5-day learning streak achieved",
            time: "Today"
        }
    ];

    activitiesContainer.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <span class="activity-icon">${activity.icon}</span>
            <div class="activity-content">
                <p>${activity.text}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

// Courses rendering
function renderCourses() {
    const coursesGrid = document.getElementById('courses-grid');
    if (!coursesGrid) return;
    
    coursesGrid.innerHTML = appState.courses.map(course => `
        <div class="course-card" onclick="openCourseModal('${course.id}')">
            <div class="course-header">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-instructor">${course.instructor} • ${course.duration}</p>
            </div>
            <p class="course-description">${course.description}</p>
            <div class="course-progress">
                <div class="progress-label">
                    <span>Progress</span>
                    <span>${course.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${course.progress}%"></div>
                </div>
            </div>
            <div class="course-actions">
                ${course.enrolled 
                    ? `<button class="btn btn--primary" onclick="event.stopPropagation(); openCourseModal('${course.id}')">Continue</button>`
                    : `<button class="btn btn--outline" onclick="event.stopPropagation(); enrollInCourse('${course.id}')">Enroll</button>`
                }
                <button class="btn btn--secondary" onclick="event.stopPropagation(); startQuiz('${course.id}')">Take Quiz</button>
            </div>
        </div>
    `).join('');
}

// Videos rendering
function renderVideos() {
    const videosGrid = document.getElementById('videos-grid');
    if (!videosGrid) return;
    
    const allLectures = [];
    
    appState.courses.forEach(course => {
        course.lectures.forEach(lecture => {
            allLectures.push({
                ...lecture,
                courseTitle: course.title,
                courseId: course.id
            });
        });
    });

    videosGrid.innerHTML = allLectures.map(lecture => `
        <div class="video-card" onclick="openVideoModal('${lecture.courseId}', '${lecture.id}')">
            <div class="video-thumbnail">
                🎥
                <div class="play-overlay">▶️</div>
            </div>
            <div class="video-info">
                <h4 class="video-title">${lecture.title}</h4>
                <p class="text-secondary">${lecture.courseTitle}</p>
                <p class="video-duration">${lecture.duration}</p>
                <p class="text-secondary" style="font-size: var(--font-size-xs);">${lecture.videoTitle || 'Educational Content'}</p>
            </div>
        </div>
    `).join('');
}

// Profile rendering
function renderProfile() {
    const profileNameInput = document.getElementById('profile-name');
    if (profileNameInput) {
        profileNameInput.value = appState.currentUser.name;
    }
    renderProgressChart();
}

function renderProgressChart() {
    const ctx = document.getElementById('progress-chart');
    if (!ctx) return;

    const enrolledCourses = appState.courses.filter(c => c.enrolled);
    
    if (enrolledCourses.length > 0) {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: enrolledCourses.map(c => c.title),
                datasets: [{
                    data: enrolledCourses.map(c => c.progress),
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Settings rendering
function renderSettings() {
    const themeSelect = document.getElementById('theme-select');
    if (themeSelect) {
        themeSelect.value = appState.settings.theme;
        
        // Ensure change handler is attached
        themeSelect.removeEventListener('change', handleThemeChange);
        themeSelect.addEventListener('change', handleThemeChange);
    }
    
    // Apply current theme
    document.documentElement.setAttribute('data-color-scheme', appState.settings.theme);
}

function handleThemeChange(event) {
    changeTheme(event.target.value);
}

// Quiz functionality
function renderQuizQuestion() {
    const quiz = appState.currentQuiz;
    const questionIndex = appState.currentQuestionIndex;
    const question = quiz.questions[questionIndex];
    
    const content = document.getElementById('quiz-content');
    if (!content) return;
    
    content.innerHTML = `
        <div class="quiz-question">
            <h3 class="question-text">${question.question}</h3>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <button class="quiz-option" onclick="selectAnswer(${index})">
                        ${option}
                    </button>
                `).join('')}
            </div>
        </div>
        
        <div class="quiz-navigation">
            <div class="quiz-progress">
                Question ${questionIndex + 1} of ${quiz.questions.length}
            </div>
            <div>
                ${questionIndex > 0 ? '<button class="btn btn--secondary" onclick="previousQuestion()">Previous</button>' : ''}
                <button class="btn btn--primary" id="next-btn" onclick="nextQuestion()" disabled>
                    ${questionIndex === quiz.questions.length - 1 ? 'Finish Quiz' : 'Next'}
                </button>
            </div>
        </div>
    `;
}

function finishQuiz() {
    const quiz = appState.currentQuiz;
    let correctAnswers = 0;
    
    quiz.questions.forEach((question, index) => {
        if (appState.quizAnswers[index] === question.correct) {
            correctAnswers++;
        }
    });
    
    const score = Math.round((correctAnswers / quiz.questions.length) * 100);
    
    const content = document.getElementById('quiz-content');
    if (content) {
        content.innerHTML = `
            <div class="quiz-score">
                <h2>Quiz Complete!</h2>
                <div class="score-text">${score}%</div>
                <p>You got ${correctAnswers} out of ${quiz.questions.length} questions correct.</p>
                <button class="btn btn--primary" onclick="closeQuizModal()">Continue Learning</button>
            </div>
        `;
    }
}

// Storage functions
function saveToStorage() {
    try {
        localStorage.setItem('campusLearningPlatform', JSON.stringify(appState));
    } catch (e) {
        console.warn('Failed to save to storage:', e);
    }
}

function loadFromStorage() {
    try {
        const saved = localStorage.getItem('campusLearningPlatform');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(appState, data);
        }
    } catch (e) {
        console.warn('Failed to load from storage:', e);
    }
}

// Close modals when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.add('hidden');
        
        // Stop video if video modal is closed
        if (event.target.id === 'video-modal') {
            const video = document.getElementById('lecture-video');
            if (video) video.src = '';
        }
    }
});