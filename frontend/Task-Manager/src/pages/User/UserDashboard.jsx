import { useUserAuth } from '../../hooks/useUserAuth';

export default function UserDashboard() {
  useUserAuth();

  return (
    <h1>UserDashboard</h1>
  );
}