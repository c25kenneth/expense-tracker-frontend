import React from "react";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import TotalInfoCard from "../../components/TotalInfoCard";
import { MdCreditCard, MdMonetizationOn, MdWallet } from "react-icons/md";
import RecentTransactions from "../../components/RecentTransactions";
import TransactionTile from "../../components/TransactionTile";
import FinancialOverview from "../../components/FinancialOverview";

const Home = () => {
  return (
    <div className="flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />

        <div className="flex flex-1">
          <div className="p-6 w-full">
            <div className="flex flex-col md:gap-6">
            <div className="grid grid-cols-1 gap-y-4 md:grid-cols-3 md:gap-x-6 min-h-[50%]">
              <TotalInfoCard
                color="bg-purple-600"
                icon={<MdCreditCard size={40} color={"white"} />}
                label="Total Balance"
                balance="$91,100"
              />
              <TotalInfoCard
                color="bg-orange-400"
                icon={<MdWallet size={40} color={"white"} />}
                label="Total Income"
                balance="$98,200"
              />
              <TotalInfoCard
                color="bg-red-500"
                icon={<MdMonetizationOn size={40} color={"white"} />}
                label="Total Expenses"
                balance="$7,100"
              />
            </div>

            <div className="flex">
              <RecentTransactions />
              <FinancialOverview />
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
