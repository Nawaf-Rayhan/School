import React from 'react';
import { Link } from 'react-router-dom';
import './css/BlogPage.css';

export const subjects = [
  {
    title: 'Mathematics',
    icon: '📐',
    blogs: [
      {
        id: 1,
        title: 'Essential Algebra Concepts You Need to Know',
        excerpt: 'Discover the core principles of algebra, from linear equations to quadratic functions, and learn how they form the foundation of higher mathematics.',
        image: 'https://i0.wp.com/learnwithexamples.org/wp-content/uploads/2024/09/Algebra-101.jpg?fit=800%2C480&ssl=1',
        date: '2nd March, 2025',
        author: 'Dr. Sarah Johnson',
        content: `
          <h2>The Building Blocks of Algebra</h2>
          <p>Algebra is the foundation of advanced mathematics, introducing the powerful concept of using letters and symbols to represent numbers and quantities. This guide will walk you through the essential concepts that every student needs to master.</p>

          <h3>1. Variables and Constants</h3>
          <p>In algebra, variables (like x and y) represent unknown values, while constants are fixed numbers. Understanding how these work together is crucial for solving equations.</p>

          <h3>2. Linear Equations</h3>
          <p>Linear equations are the simplest form of algebraic equations. They follow the pattern ax + b = c, where:</p>
          <ul>
            <li>a is the coefficient</li>
            <li>x is the variable</li>
            <li>b is the constant term</li>
            <li>c is the solution</li>
          </ul>

          <h3>3. Quadratic Expressions</h3>
          <p>Quadratic expressions take the form ax² + bx + c. These form the basis for understanding parabolas and solving more complex equations.</p>

          <h3>4. Key Operations</h3>
          <p>Master these fundamental operations:</p>
          <ul>
            <li>Combining like terms</li>
            <li>Distributive property</li>
            <li>FOIL method</li>
            <li>Factoring</li>
          </ul>

          <h3>5. Practical Applications</h3>
          <p>Algebra isn't just abstract math - it's used in:</p>
          <ul>
            <li>Financial calculations</li>
            <li>Scientific research</li>
            <li>Engineering design</li>
            <li>Computer programming</li>
          </ul>

          <h2>Practice Problems</h2>
          <p>Try these exercises to reinforce your understanding:</p>
          <ol>
            <li>Solve: 2x + 5 = 13</li>
            <li>Simplify: 3(x + 2) - 2(x - 1)</li>
            <li>Factor: x² + 5x + 6</li>
          </ol>
        `
      },
      {
        id: 2,
        title: 'Understanding Calculus Made Easy',
        excerpt: 'Grasp the fundamental concepts of calculus, from limits and derivatives to integrals, with clear explanations and real-world applications.',
        image: 'https://miro.medium.com/v2/resize:fit:990/1*RJ8DZD1b-ipwDENqdK3WRA.png',
        date: '1st March, 2025',
        author: 'Prof. Michael Lee',
        content: `
          <h2>Introduction to Calculus</h2>
          <p>Calculus is the study of continuous change. It provides the tools we need to analyze dynamic systems, from planetary motion to economic growth.</p>

          <h3>1. Limits</h3>
          <p>Limits are the foundation of calculus. They help us understand what happens as we approach a specific value:</p>
          <ul>
            <li>Definition of limits</li>
            <li>One-sided limits</li>
            <li>Limit laws</li>
            <li>Continuity</li>
          </ul>

          <h3>2. Derivatives</h3>
          <p>Derivatives measure the rate of change. Key concepts include:</p>
          <ul>
            <li>Definition of derivatives</li>
            <li>Power rule</li>
            <li>Product and quotient rules</li>
            <li>Chain rule</li>
          </ul>

          <h3>3. Applications of Derivatives</h3>
          <p>Derivatives are used in:</p>
          <ul>
            <li>Finding maximum and minimum values</li>
            <li>Rate of change problems</li>
            <li>Optimization</li>
            <li>Related rates</li>
          </ul>

          <h3>4. Integration</h3>
          <p>Integration is the reverse of differentiation. It helps us find:</p>
          <ul>
            <li>Area under curves</li>
            <li>Volume of solids</li>
            <li>Total change from rate of change</li>
          </ul>

          <h2>Practice Examples</h2>
          <p>Work through these examples:</p>
          <ol>
            <li>Find the limit as x approaches 2: (x² - 4)/(x - 2)</li>
            <li>Differentiate: y = x³ + 2x² - 5x + 1</li>
            <li>Find the area under y = x² from x = 0 to x = 2</li>
          </ol>
        `
      }
    ]
  },
  {
    title: 'Physics',
    icon: '⚡',
    blogs: [
      {
        id: 3,
        title: 'Modern Physics Explained Simply',
        excerpt: 'Journey through the revolutionary concepts of quantum mechanics and relativity that changed our understanding of the universe.',
        image: 'https://images.theconversation.com/files/191827/original/file-20171025-25516-g7rtyl.jpg?ixlib=rb-4.1.0&rect=0%2C70%2C7875%2C5667&q=45&auto=format&w=926&fit=clip',
        date: '28th Feb, 2025',
        author: 'Dr. Robert Chen',
        content: `
          <h2>The Revolution of Modern Physics</h2>
          <p>Modern physics represents a dramatic departure from classical physics, introducing mind-bending concepts that challenge our everyday experience of reality.</p>

          <h3>1. Special Relativity</h3>
          <p>Einstein's theory changed our understanding of space and time:</p>
          <ul>
            <li>Time dilation</li>
            <li>Length contraction</li>
            <li>Mass-energy equivalence (E = mc²)</li>
            <li>The speed of light as a universal constant</li>
          </ul>

          <h3>2. Quantum Mechanics</h3>
          <p>The physics of the very small revealed strange new principles:</p>
          <ul>
            <li>Wave-particle duality</li>
            <li>Heisenberg's uncertainty principle</li>
            <li>Quantum superposition</li>
            <li>Quantum entanglement</li>
          </ul>

          <h3>3. Applications in Modern Technology</h3>
          <p>Modern physics enables many technologies we use daily:</p>
          <ul>
            <li>Transistors and microprocessors</li>
            <li>Laser technology</li>
            <li>GPS systems (requiring relativistic corrections)</li>
            <li>Quantum cryptography</li>
          </ul>

          <h3>4. Current Frontiers</h3>
          <p>Modern physics continues to evolve with research in:</p>
          <ul>
            <li>Quantum computing</li>
            <li>String theory</li>
            <li>Dark matter and dark energy</li>
            <li>Quantum gravity</li>
          </ul>

          <h2>Key Experiments</h2>
          <p>Historical experiments that shaped modern physics:</p>
          <ol>
            <li>Double-slit experiment</li>
            <li>Michelson-Morley experiment</li>
            <li>Stern-Gerlach experiment</li>
            <li>Bell's inequality tests</li>
          </ol>
        `
      },
      {
        id: 4,
        title: 'Practical Applications of Newton\'s Laws',
        excerpt: 'Understand how Newton\'s three laws of motion govern everything from walking and driving to sports and space travel.',
        image: 'https://www.teachengineering.org/Images/newPT/newtonapple2.png',
        date: '25th Feb, 2025',
        author: 'Prof. Emily White',
        content: `
          <h2>Newton's Laws in Action</h2>
          <p>Newton's laws of motion form the foundation of classical mechanics and explain most everyday physical phenomena.</p>

          <h3>1. First Law: Inertia</h3>
          <p>An object will remain at rest or in uniform motion unless acted upon by an external force.</p>
          <p>Examples in daily life:</p>
          <ul>
            <li>Seat belts in cars</li>
            <li>Objects sliding on dashboard when braking</li>
            <li>Pushing a heavy shopping cart</li>
            <li>Ice skating</li>
          </ul>

          <h3>2. Second Law: F = ma</h3>
          <p>Force equals mass times acceleration. This law helps us understand:</p>
          <ul>
            <li>How cars accelerate</li>
            <li>Rocket propulsion</li>
            <li>Elevator motion</li>
            <li>Sports performance</li>
          </ul>

          <h3>3. Third Law: Action-Reaction</h3>
          <p>For every action, there is an equal and opposite reaction:</p>
          <ul>
            <li>Walking and running</li>
            <li>Rowing a boat</li>
            <li>Rocket propulsion</li>
            <li>Recoil of a gun</li>
          </ul>

          <h3>4. Real-World Applications</h3>
          <p>Newton's laws are crucial in:</p>
          <ul>
            <li>Vehicle design</li>
            <li>Sports equipment development</li>
            <li>Space exploration</li>
            <li>Construction and engineering</li>
          </ul>

          <h2>Practice Problems</h2>
          <p>Apply Newton's laws to solve these scenarios:</p>
          <ol>
            <li>Calculate the force needed to accelerate a 1000kg car from 0 to 60 km/h in 8 seconds</li>
            <li>Explain why astronauts float in space using Newton's laws</li>
            <li>Analyze the forces involved in a game of pool</li>
          </ol>
        `
      }
    ]
  },
  {
    title: 'Chemistry',
    icon: '⚗️',
    blogs: [
      {
        id: 5,
        title: 'Organic Chemistry Fundamentals',
        excerpt: 'Learn the basics of organic chemistry with practical examples...',
        image: 'https://i.ytimg.com/vi/B_ketdzJtY8/maxresdefault.jpg',
        date: '22nd Feb, 2025',
        author: 'Dr. Lisa Martinez',
        content: `
    <h2>Introduction to Organic Chemistry</h2>
    <p>Organic chemistry is the study of carbon-containing compounds, particularly hydrocarbons and their derivatives. It plays a critical role in pharmaceuticals, petrochemicals, and biochemistry.</p>

    <h3>Functional Groups</h3>
    <p>Functional groups are specific atoms or groups of atoms within molecules that determine the chemical properties of those molecules.</p>
    <ul>
      <li>Alcohols (–OH)</li>
      <li>Carboxylic acids (–COOH)</li>
      <li>Amines (–NH<sub>2</sub>)</li>
    </ul>

    <h3>Isomerism</h3>
    <p>Isomers have the same molecular formula but different structural formulas.</p>
    <ul>
      <li>Structural isomers</li>
      <li>Stereoisomers</li>
    </ul>

    <h3>Common Organic Reactions</h3>
    <p>Examples include:</p>
    <ul>
      <li>Addition Reactions</li>
      <li>Substitution Reactions</li>
      <li>Elimination Reactions</li>
    </ul>

    <h2>Practical Applications</h2>
    <p>Organic chemistry is used in making soaps, plastics, fuels, dyes, and medicines.</p>
  `
      },
      {
        id: 6,
        title: 'Balancing Chemical Equations',
        excerpt: 'Master the art of balancing chemical equations step by step...',
        image: 'https://i.ytimg.com/vi/e_C-V5vJv80/sddefault.jpg',
        date: '20th Feb, 2025',
        author: 'Prof. James Wilson',
        content: `
    <h2>Why Balance Chemical Equations?</h2>
    <p>The law of conservation of mass states that matter cannot be created or destroyed. In chemical reactions, this means atoms must be balanced on both sides of the equation.</p>

    <h3>Steps to Balance</h3>
    <ol>
      <li>Write the unbalanced equation</li>
      <li>Count the atoms of each element</li>
      <li>Add coefficients to balance atoms</li>
      <li>Check the balance of all atoms</li>
    </ol>

    <h3>Example</h3>
    <p>Unbalanced: H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O</p>
    <p>Balanced: 2H<sub>2</sub> + O<sub>2</sub> → 2H<sub>2</sub>O</p>

    <h3>Practice Tips</h3>
    <ul>
      <li>Start with the element that appears in the fewest compounds</li>
      <li>Leave hydrogen and oxygen for last</li>
      <li>Use a pencil and paper for trial-and-error</li>
    </ul>
  `
      }
    ]
  },
  {
    title: 'Biology',
    icon: '🧬',
    blogs: [
      {
        id: 7,
        title: 'Cell Biology Essentials',
        excerpt: 'Explore the fascinating world of cellular biology...',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRViw3EQXzHnkHeuZ0k0vQbq_YXi8yClfBKKA&s',
        date: '18th Feb, 2025',
        author: 'Dr. Maria Garcia',
        content: `
    <h2>What is Cell Biology?</h2>
    <p>Cell biology is the study of cell structure and function. All living things are made up of cells — from bacteria to humans.</p>

    <h3>Types of Cells</h3>
    <ul>
      <li><strong>Prokaryotic:</strong> No nucleus (e.g., bacteria)</li>
      <li><strong>Eukaryotic:</strong> Have a nucleus (e.g., plant and animal cells)</li>
    </ul>

    <h3>Cell Organelles</h3>
    <ul>
      <li><strong>Nucleus:</strong> Stores DNA</li>
      <li><strong>Mitochondria:</strong> Produces energy</li>
      <li><strong>Golgi Apparatus:</strong> Processes proteins</li>
      <li><strong>Ribosomes:</strong> Make proteins</li>
    </ul>

    <h3>Key Processes</h3>
    <p>Cells undergo mitosis, generate energy through respiration, and communicate via signaling pathways.</p>
  `
      },
      {
        id: 8,
        title: 'Understanding DNA and Genetics',
        excerpt: 'Decode the mysteries of genetics and heredity...',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiOj989S-q5OXZ1o2WxJnSIkfRU2BLtEQfEQ&s',
        date: '15th Feb, 2025',
        author: 'Prof. David Brown',
        content: `
    <h2>DNA: The Blueprint of Life</h2>
    <p>DNA (deoxyribonucleic acid) is a double-helix molecule composed of nucleotides. It carries the genetic instructions used in the growth and functioning of all organisms.</p>

    <h3>Gene Structure</h3>
    <p>A gene is a segment of DNA that codes for a specific protein. Humans have around 20,000–25,000 genes.</p>

    <h3>Mendelian Genetics</h3>
    <ul>
      <li>Dominant vs Recessive traits</li>
      <li>Genotype and Phenotype</li>
      <li>Punnett Squares</li>
    </ul>

    <h3>Modern Applications</h3>
    <ul>
      <li>Genetic Engineering (CRISPR)</li>
      <li>Gene Therapy</li>
      <li>Personalized Medicine</li>
    </ul>
  `
      }
    ]
  },
  {
    title: 'ICT',
    icon: '💻',
    blogs: [
      {
        id: 9,
        title: 'Introduction to Programming',
        excerpt: 'Start your journey into the world of coding...',
        image: 'https://www.hubspot.com/hubfs/web-development.webp',
        date: '12th Feb, 2025',
        author: 'Sarah Code',
 content: `
    <h2>What is Programming?</h2>
    <p>Programming is the process of creating a set of instructions that tell a computer how to perform a task. Languages like Python, JavaScript, and C++ are commonly used.</p>

    <h3>Key Concepts</h3>
    <ul>
      <li>Variables and Data Types</li>
      <li>Conditional Statements (if/else)</li>
      <li>Loops (for/while)</li>
      <li>Functions and Reusability</li>
    </ul>

    <h3>Why Learn Programming?</h3>
    <p>Programming builds problem-solving skills and opens careers in web development, data science, cybersecurity, and more.</p>

    <h3>Beginner Project Ideas</h3>
    <ul>
      <li>Simple calculator</li>
      <li>To-do list app</li>
      <li>Interactive quiz</li>
    </ul>
  `
      },
      {
        id: 10,
        title: 'Web Development Basics',
        excerpt: 'Web Development Is A Trending Topic Which Co...',
        image: 'https://media.licdn.com/dms/image/v2/D5612AQHyLFkv9YBcGA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1715058774193?e=2147483647&v=beta&t=7yqv62DbvJWPvycGiDX4FGb79GOPsVB_dreB-SHh36E',
        date: '10th Feb, 2025',
        author: 'John Developer',
content: `
    <h2>Frontend vs Backend</h2>
    <p>Web development consists of two main parts:</p>
    <ul>
      <li><strong>Frontend:</strong> HTML, CSS, JavaScript</li>
      <li><strong>Backend:</strong> Node.js, Express, Python, databases</li>
    </ul>

    <h3>Frontend Technologies</h3>
    <ul>
      <li>HTML – Structure</li>
      <li>CSS – Styling</li>
      <li>JavaScript – Interactivity</li>
    </ul>

    <h3>Backend Concepts</h3>
    <p>Backends handle data processing, authentication, and server logic using frameworks and databases like MongoDB or PostgreSQL.</p>

    <h3>Tools to Know</h3>
    <ul>
      <li>Visual Studio Code</li>
      <li>Git and GitHub</li>
      <li>React, Tailwind CSS</li>
    </ul>
  `
      }
    ]
  }
];

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [activeFilter, setActiveFilter] = React.useState('All Topics');
  const [displayedBlogs, setDisplayedBlogs] = React.useState([]);

  // Get unique subject titles for filter buttons
  const subjectTitles = ['All Topics', ...new Set(subjects.map(subject => subject.title))];

  // Function to handle search and filter
  const filterAndSearchBlogs = React.useCallback(() => {
    let filtered = [];

    // First, filter by topic
    if (activeFilter === 'All Topics') {
      filtered = [...subjects];
    } else {
      filtered = subjects.filter(subject => subject.title === activeFilter);
    }

    // Then, search within the filtered results
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.map(subject => ({
        ...subject,
        blogs: subject.blogs.filter(blog =>
          blog.title.toLowerCase().includes(searchLower) ||
          blog.excerpt.toLowerCase().includes(searchLower) ||
          blog.author.toLowerCase().includes(searchLower) ||
          blog.content?.toLowerCase().includes(searchLower)
        )
      }));
    }

    // Remove empty subjects
    filtered = filtered.filter(subject => subject.blogs.length > 0);
    setDisplayedBlogs(filtered);
  }, [searchTerm, activeFilter]);

  // Effect to update results when search or filter changes
  React.useEffect(() => {
    filterAndSearchBlogs();
  }, [filterAndSearchBlogs]);

  // Debounced search handler
  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  // Filter button handler
  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className="blog-container">
      <header className="blog-header">
        <h1 className="blog-title">Educational Blog</h1>
        <p className="blog-subtitle">
          Discover the latest insights in Chemistry, Biology, and ICT. Stay
          updated with cutting-edge research and practical knowledge.
        </p>
        
        <div className="search-container">
          <input
            type="text"
            placeholder="Search for articles, topics, or authors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-container">
          {subjectTitles.map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => handleFilterClick(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search Results Summary */}
        {searchTerm && (
          <div className="search-results">
            Found {displayedBlogs.reduce((acc, subject) => acc + subject.blogs.length, 0)} results 
            for "{searchTerm}"
          </div>
        )}
      </header>

      <main className="blog-content">
        <div className="blog-sections">
          {displayedBlogs.map((subject, index) => (
            <section key={index} className="blog-section">
              <div className="section-header">
                <h2 className="section-title">
                  <span>{subject.icon}</span>
                  {subject.title}
                </h2>
              </div>
              
              <div className="section-content">
                <div className="blog-list">
                  {subject.blogs.map(blog => (
                    <Link to={`/blog/${blog.id}`} key={blog.id} className="blog-card">
                      <img src={blog.image} alt={blog.title} className="blog-card-image" />
                      <div className="blog-card-content">
                        <h3 className="blog-card-title">{blog.title}</h3>
                        <p className="blog-card-excerpt">{blog.excerpt}</p>
                        <div className="blog-card-meta">
                          <span className="blog-card-date">
                            📅 {blog.date}
                          </span>
                          <span className="blog-card-author">
                            ✍️ {blog.author}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
};

export default BlogPage;
