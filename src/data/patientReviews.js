const firstReviews = [
  { department: "Dentistry", type: "Dental Care", quote: "Sample review: The staff explained the procedure clearly and made the visit comfortable." },
  { department: "ENT", type: "ENT Consultation", quote: "Sample review: Booking was straightforward and the consultation was informative." },
  { department: "General Medicine", type: "General Medicine", quote: "Sample review: The team was attentive and answered all our questions." },
];

const comments = [
  "The consultation gave us time to discuss our concerns without feeling rushed.",
  "We appreciated the clear explanation of the available care options.",
  "The welcoming atmosphere helped make our first visit feel easier.",
  "Our questions about preparing for the visit were answered clearly.",
  "The dentist explained the checkup in simple, reassuring language.",
  "The doctor listened carefully before discussing the next steps.",
  "The team helped us understand what to expect from the consultation.",
  "We felt comfortable asking questions about our family’s healthcare.",
  "The appointment enquiry process was easy to follow.",
  "A calm environment made the dental consultation more comfortable.",
  "The explanation of preventive dental care was easy to understand.",
  "We appreciated the thoughtful approach to our questions.",
  "The consultation helped us organize our concerns and priorities.",
  "The team explained the follow-up options patiently.",
  "The doctor made sure we understood the information discussed.",
  "We appreciated being included in the discussion about care options.",
  "The clinic information helped us choose the right specialty.",
  "The dental team explained each part of the examination beforehand.",
  "We received helpful guidance about preparing for a specialist visit.",
  "The staff made the consultation feel welcoming and organized.",
  "There was time to talk through our general health questions.",
  "The doctor explained the assessment in a clear and considerate way.",
  "We appreciated the attention given to our individual concerns.",
  "The team offered a reassuring introduction to the consultation.",
  "The discussion about oral hygiene was practical and easy to follow.",
  "The consultation gave us a clearer understanding of possible next steps.",
  "We appreciated the straightforward communication throughout our visit.",
  "Our family felt welcome from the beginning of the consultation.",
  "The doctor took care to explain unfamiliar medical terms.",
  "The team listened to our preferences while discussing appointment options.",
  "The specialist answered our ear and throat questions patiently.",
  "The dental consultation felt thoughtful and focused on our concerns.",
  "We appreciated the clear guidance about arranging a follow-up discussion.",
  "The surgical consultation explained the assessment process clearly.",
  "The doctor gave us space to ask the questions we had prepared.",
  "The team was considerate when discussing our appointment preferences.",
  "The consultation helped us feel more informed about our choices.",
  "We appreciated the approachable manner of the medical team.",
  "Our questions about routine checkups were handled with care.",
  "The dentist explained the available consultation categories clearly.",
  "The clinic’s welcoming spaces made the visit feel less stressful.",
  "The doctor listened to our concerns and explained the assessment calmly.",
  "We appreciated the respectful communication during our family’s visit.",
  "The team helped us understand the steps involved in requesting care.",
  "The discussion was clear, patient and easy to follow.",
  "We felt comfortable asking for clarification during the consultation.",
  "The team made sure our final questions were addressed before we left.",
];

// Names are paired explicitly with each fictional avatar, row by row.
const names = [
  "Aarav", "Meera", "Vikram", "Sneha", "Rohan", "Anika", "Pooja", "Dev", "Ishita", "Arun",
  "Nisha", "Kabir", "Riya", "Sanjay", "Neha", "Aditya", "Kavya", "Manoj", "Divya", "Rahul",
  "Nikhil", "Priya", "Amit", "Asha", "Varun", "Sonal", "Vivek", "Rekha", "Deepak", "Tara",
  "Maya", "Ajay", "Leela", "Siddharth", "Anjali", "Pranav", "Shreya", "Rakesh", "Saira", "Harish",
  "Gautam", "Tanvi", "Sameer", "Mitali", "Akash", "Bhavna", "Raj", "Suhani", "Kiran", "Mira",
];
export const reviewDepartments = ["Dentistry", "ENT", "General Surgery", "General Medicine"];

export const patientReviews = [
  ...firstReviews,
  ...comments.map((quote, index) => {
    const department = reviewDepartments[index % reviewDepartments.length];
    return { department, type: department, quote: `Sample review: ${quote}` };
  }),
].map((review, index) => ({ ...review, id: `sample-review-${index + 1}`, name: names[index], rating: 5, avatarIndex: index }));

