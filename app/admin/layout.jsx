import AdminClientLayout from './AdminClientLayout';

export const metadata = {
  title: 'Admin Dashboard | Lyceum Roastery',
  description: 'Lyceum Roastery Administrative Panel',
  robots: 'noindex, nofollow', // Prevent search engines from indexing the admin area
};

export default function AdminLayout({ children }) {
  return <AdminClientLayout>{children}</AdminClientLayout>;
}
