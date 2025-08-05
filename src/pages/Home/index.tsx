import {PersonalHeader} from '@/pages/Home/header'
import { Outlet } from 'react-router-dom'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <PersonalHeader />
      <main className="mt-20 px-4 py-8 flex-1"> {/* mt-20相当于80px */}
        <Outlet />
      </main>
    </div>
  );
};
export default Home