import Card from "./components/Card";





const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "London, UK",
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "1 week ago",
    post: "iOS Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Cupertino, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "2 days ago",
    post: "Backend Developer (Node.js)",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Bangalore, India",
  },
  {
    brandLogo: "https://logo.clearbit.com/netflix.com",
    companyName: "Netflix",
    datePosted: "5 days ago",
    post: "UI/UX Designer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: "$65/hr",
    location: "Los Angeles, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "1 day ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Hyderabad, India",
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer (Azure)",
    tag1: "Full-time",
    tag2: "Mid Level",
    pay: "$58/hr",
    location: "Seattle, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/tesla.com",
    companyName: "Tesla",
    datePosted: "2 weeks ago",
    post: "Software Engineer (Autopilot)",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Austin, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/nvidia.com",
    companyName: "NVIDIA",
    datePosted: "6 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Santa Clara, USA",
  },
  {
    brandLogo: "https://logo.clearbit.com/adobe.com",
    companyName: "Adobe",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$45/hr",
    location: "Noida, India",
  },
  {
    brandLogo: "https://logo.clearbit.com/openai.com",
    companyName: "OpenAI",
    datePosted: "3 hours ago",
    post: "AI Research Engineer",
    tag1: "Full-time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "San Francisco, USA",
  },
];


  return (
    <div className="parent">
    { jobOpenings.map (function(elem ,idx){
      return <div key={idx}>
      <Card company={elem.companyName} post={elem.post} datePosted={elem.datePosted} brandLogo={elem.brandLogo} pay={elem.pay} location={elem.location} tag1={elem.tag1} tag2={elem.tag2}/>;
   </div>
    })}
    
    </div>
  );
};

export default App;
