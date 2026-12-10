export const academicQualifications = [
  {
    id: 'mca-sastra',
    course: 'Master of Computer Applications (MCA)',
    college: 'SASTRA Deemed to be University, India',
    logo: '/src/assets/sastra.png',
    instituteInitials: 'SASTRA',
    duration: 'August 2018 – May 2020',
    cgpa: '7.78 CGPA',
    honors: 'First Class with Distinction',
    accent: 'lavender',
    summary: 'Advanced computing coursework focusing on distributed systems, enterprise software engineering, database architectures, and algorithm design.'
  },
  {
    id: 'bca-pmist',
    course: 'Bachelor of Computer Applications (BCA)',
    college: 'Periyar Maniammai Institute of Science and Technology, India',
    logo: '/src/assets/pmist.png',
    instituteInitials: 'PMIST',
    duration: 'July 2015 – May 2018',
    cgpa: '7.93 CGPA',
    honors: 'Gold Medalist',
    accent: 'peach',
    summary: 'Foundational computer science program recognized with university Gold Medal for academic distinction, core programming principles, and software project excellence.'
  }
];

export const professionalCourses = [
  {
    id: 'cloud-data-eng',
    course: 'Cloud Data Engineering (includes AWS & Databricks)',
    institute: 'Bluegenix Technologies',
    logo: '/src/assets/bluegenix.png',
    instituteInitials: 'Bluegenix',
    location: 'Chennai, India',
    duration: 'Dec 2025 – Mar 2026',
    accent: 'sky',
    description: 'Developed expertise in designing and implementing scalable data solutions and building efficient ETL pipelines.',
    competencyGroups: [
      {
        title: 'AWS Services',
        items: ['S3', 'Redshift', 'Kinesis', 'Glue', 'DynamoDB']
      },
      {
        title: 'Big Data & Pipelines',
        items: ['Apache Spark', 'Databricks', 'Python', 'SQL', 'Linux']
      }
    ]
  },
  {
    id: 'automation-testing',
    course: 'Automation Testing & Full Stack API Testing',
    institute: 'Testleaf Software Solutions Pvt. Ltd.',
    logo: '/src/assets/testleaf.png',
    instituteInitials: 'Testleaf',
    location: 'Chennai, India',
    duration: 'Apr 2023 – Sep 2023',
    accent: 'mint',
    description: 'Gained hands-on practical experience across test automation frameworks, API validation, and continuous integration workflows.',
    competencyGroups: [
      {
        title: 'Test Automation & BDD',
        items: ['Selenium WebDriver', 'TestNG', 'Cucumber']
      },
      {
        title: 'API Testing & Mocking',
        items: ['Postman', 'Rest Assured', 'Swagger', 'GraphQL', 'WireMock']
      },
      {
        title: 'Performance & CI/CD',
        items: ['JMeter', 'Jenkins']
      }
    ]
  }
];

