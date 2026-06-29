import React from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PageContainer from 'src/components/container/PageContainer';
import DashboardCard from '../../components/shared/DashboardCard';
import Exams from './Components/Exams';
import TeacherDashboard from '../teacher/TeacherDashboard';

const ExamPage = () => {
  const { pathname } = useLocation();
  const { userInfo } = useSelector((state) => state.auth);

  if (userInfo?.role === 'teacher' && pathname === '/dashboard') {
    return <TeacherDashboard />;
  }

  return (
    <PageContainer title="Exam Page" description="Active Exams">
      <DashboardCard title="All Active Exams">
        <Exams />
      </DashboardCard>
    </PageContainer>
  );
};

export default ExamPage;
