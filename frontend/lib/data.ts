export const organizations = [
  { id: "ORG-001", name: "Tech Solutions", owner: "Rahul Sharma" },
  { id: "ORG-002", name: "Design Studio", owner: "Priya Verma" },
];

export const members = [
  { id: "M-001", name: "Rahul Sharma", email: "rahul@example.com", role: "Admin" },
  { id: "M-002", name: "Priya Verma", email: "priya@example.com", role: "Manager" },
  { id: "M-003", name: "Amit Patel", email: "amit@example.com", role: "Member" },
];

export const projects = [
  { id: "P-001", name: "Website Redesign", status: "In Progress", owner: "Rahul Sharma" },
  { id: "P-002", name: "Mobile App", status: "Completed", owner: "Priya Verma" },
];

export const tasks = [
  { id: "T-001", title: "Design Homepage", project: "Website Redesign", status: "Done", assignedTo: "Amit Patel" },
  { id: "T-002", title: "Fix Login Bug", project: "Mobile App", status: "Pending", assignedTo: "Priya Verma" },
];