import {
  mockCenters,
  mockDashboard,
  mockFinance,
  mockParentAchievements,
  mockSurveys,
  defaultPrivacy,
  getMockChildDetail,
} from '@/mocks/data';
import type { ChildDetail, FinanceSummary, ParentDashboard, PrivacySettings } from '@/types';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export async function fetchDashboard(): Promise<ParentDashboard> {
  await delay();
  return mockDashboard;
}

export async function fetchChildDetail(childId: string): Promise<ChildDetail | null> {
  await delay();
  return getMockChildDetail(childId);
}

export async function fetchFinance(): Promise<FinanceSummary> {
  await delay();
  return mockFinance;
}

export async function fetchParentAchievements() {
  await delay();
  return mockParentAchievements;
}

export async function fetchCenters() {
  await delay();
  return mockCenters;
}

export async function fetchSurveys() {
  await delay();
  return mockSurveys;
}

export async function fetchPrivacySettings(): Promise<PrivacySettings> {
  await delay();
  return { ...defaultPrivacy };
}
