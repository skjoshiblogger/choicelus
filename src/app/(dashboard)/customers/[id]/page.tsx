
import { EditCustomerForm } from "@/components/customers/edit-customer-form";

// Mock data - in a real app, you'd fetch this from a database
const customers = [
  { id: 'choice-cnf-001', partyName: 'Global Logistics', type: 'C&F', contactPerson: 'Anjali Sharma', mobile: '9876543210', assignedTo: 'None', status: 'Active', address: '123 Main St, Mumbai', gst: '27AAAAA0000A1Z5' },
  { id: 'choice-ss-001', partyName: 'National Distributors', type: 'Super Stockist', contactPerson: 'Rohan Verma', mobile: '8765432109', assignedTo: 'choice-cnf-001', status: 'Active', address: '456 MG Road, Delhi', gst: '07BBBBB0000B1Z6' },
  { id: 'choice-dbr-001', partyName: 'City Wholesalers', type: 'Distributor', contactPerson: 'Priya Singh', mobile: '7654321098', assignedTo: 'choice-ss-001', status: 'Active', address: '789 Park Ave, Bangalore', gst: '29CCCCC0000C1Z7' },
  { id: 'choice-ret-001', partyName: 'Corner Store', type: 'Retailer', contactPerson: 'Amit Patel', mobile: '6543210987', assignedTo: 'choice-dbr-001', status: 'Active', address: '321 Market St, Chennai' },
  { id: 'choice-ret-002', partyName: 'Daily Needs', type: 'Retailer', contactPerson: 'Sneha Reddy', mobile: '5432109876', assignedTo: 'choice-dbr-001', status: 'Inactive', address: '654 Local Square, Hyderabad' },
  { id: 'choice-ss-002', partyName: 'Statewide Supplies', type: 'Super Stockist', contactPerson: 'Vikram Mehta', mobile: '4321098765', assignedTo: 'None', status: 'Active', address: '987 Trade Center, Pune', gst: '27DDDDD0000D1Z8' },
  { id: 'choice-dbr-002', partyName: 'Regional Traders', type: 'Distributor', contactPerson: 'Meera Desai', mobile: '3210987654', assignedTo: 'choice-ss-002', status: 'Active', address: '159 Business Bay, Ahmedabad', gst: '24EEEEE0000E1Z9' },
];

export async function generateStaticParams() {
  return customers.map((customer) => ({
    id: customer.id,
  }))
}

export default function EditCustomerPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const customer = customers.find(c => c.id === id);

  if (!customer) {
    return <div>Customer not found</div>;
  }

  return <EditCustomerForm customer={customer} />;
}
