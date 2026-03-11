"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Plus, Users, UserPlus, X, MessageCircle, Pencil, Trash2, Eye } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type MemberStatus = "candidate" | "confirmed" | "rejected";

// Helper to generate sample mental profile data
const generateMentalProfile = (seed: number): MentalProfile => ({
  emotionalState: {
    anxiety: (seed * 3) % 10 + 1,
    depression: (seed * 2) % 10 + 1,
    loneliness: (seed * 5) % 10 + 1,
    anger: (seed * 7) % 10 + 1,
    identity: (seed * 4) % 10 + 1,
    shameGuilty: (seed * 6) % 10 + 1,
    confusion: (seed * 8) % 10 + 1,
  },
  relationships: {
    home: (seed * 2) % 10 + 1,
    family: (seed * 4) % 10 + 1,
    work: (seed * 6) % 10 + 1,
    social: (seed * 3) % 10 + 1,
    closeFriends: (seed * 5) % 10 + 1,
  },
  personalNeeds: {
    connect: (seed * 7) % 10 + 1,
    safety: (seed * 2) % 10 + 1,
    autonomy: (seed * 4) % 10 + 1,
    compete: (seed * 8) % 10 + 1,
    purposeMeaning: (seed * 3) % 10 + 1,
    selfWorth: (seed * 5) % 10 + 1,
  },
});

interface MentalProfile {
  emotionalState: {
    anxiety: number;
    depression: number;
    loneliness: number;
    anger: number;
    identity: number;
    shameGuilty: number;
    confusion: number;
  };
  relationships: {
    home: number;
    family: number;
    work: number;
    social: number;
    closeFriends: number;
  };
  personalNeeds: {
    connect: number;
    safety: number;
    autonomy: number;
    compete: number;
    purposeMeaning: number;
    selfWorth: number;
  };
}

interface GroupMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  joined: string;
  actions: number;
  rejectedActions: number;
  status: MemberStatus;
  mentalProfile: MentalProfile;
}

type GroupStyle = "closed" | "open";
type GroupTarget = "support" | "social" | "community" | "organization";

interface GroupData {
  id: string;
  date: string;
  groupId: string;
  groupTitle: string;
  description?: string;
  groupType: "chat" | "video" | "mixed";
  groupStyle: GroupStyle;
  groupTarget: GroupTarget;
  facilitatorId: string;
  facilitatorName: string;
  expectedMembers: number;
  existingMembers: number;
  meetingSchedule: { day: string; hour: string };
  numberOfMembers: number;
  lastGroupMeeting: string;
  members: GroupMember[];
}

export interface GroupManagementTranslations {
  gmDate: string;
  gmGroupId: string;
  gmGroupTitle: string;
  gmNoOfMembers: string;
  gmLastGroupMeeting: string;
  gmMembersList: string;
  gmCloseList: string;
  gmOpenList: string;
  gmNoMembers: string;
  gmMemberName: string;
  gmMemberRole: string;
  gmMemberJoined: string;
  gmMemberActions: string;
  gmMemberRejectedActions: string;
  gmMemberStatus: string;
  gmMemberProfile: string;
  gmStatusCandidate: string;
  gmStatusConfirmed: string;
  gmStatusRejected: string;
  gmNewGroupHeading: string;
  gmCancelNewGroup: string;
  gmGroupTitleInput: string;
  gmGroupTitlePlaceholder: string;
  gmFacilitatorName: string;
  gmFacilitatorPlaceholder: string;
  gmDescription: string;
  gmDescriptionPlaceholder: string;
  gmCreateGroup: string;
  gmStartNewGroup: string;
  gmGroupType: string;
  gmGroupTypeChat: string;
  gmGroupTypeVideo: string;
  gmGroupTypeMixed: string;
  gmGroupStyle: string;
  gmGroupStyleClosed: string;
  gmGroupStyleOpen: string;
  gmGroupTarget: string;
  gmGroupTargetSupport: string;
  gmGroupTargetSocial: string;
  gmGroupTargetCommunity: string;
  gmGroupTargetOrganization: string;
  gmFacilitatorId: string;
  gmFacilitatorIdPlaceholder: string;
  gmExpectedMembers: string;
  gmExpectedMembersPlaceholder: string;
  gmExistingMembers: string;
  gmMeetingDays: string;
  gmSelectDay: string;
  gmSelectHour: string;
  gmSunday: string;
  gmMonday: string;
  gmTuesday: string;
  gmWednesday: string;
  gmThursday: string;
  gmFriday: string;
  gmSaturday: string;
  gmEnterGroupChat: string;
  gmUpdateGroup: string;
  gmSelectFromWaitingList: string;
  gmAddExistingMembers: string;
  gmAddMember: string;
  gmMemberNamePh: string;
  gmMemberRolePh: string;
  gmRemoveMember: string;
  groupManagement: string;
}

const SAMPLE_GROUPS: GroupData[] = [
  {
    id: "1",
    date: "2026-03-08",
    groupId: "GRP-001",
    groupTitle: "Anxiety Support Circle",
    description: "",
    groupType: "video",
    groupStyle: "closed",
    groupTarget: "support",
    facilitatorId: "FAC-001",
    facilitatorName: "Dr. Sarah Mitchell",
    expectedMembers: 10,
    existingMembers: 8,
    meetingSchedule: { day: "Monday", hour: "18:00" },
    numberOfMembers: 8,
    lastGroupMeeting: "2026-03-01",
    members: [
      { id: "m1", name: "Sarah Cohen", email: "sarah.cohen@email.com", phone: "054-1234567", role: "Facilitator", joined: "2025-09-01", actions: 42, rejectedActions: 3, status: "confirmed", mentalProfile: generateMentalProfile(1) },
      { id: "m2", name: "David Levy", email: "david.levy@email.com", phone: "052-2345678", role: "Member", joined: "2025-09-15", actions: 18, rejectedActions: 2, status: "confirmed", mentalProfile: generateMentalProfile(2) },
      { id: "m3", name: "Rachel Green", email: "rachel.green@email.com", phone: "050-3456789", role: "Member", joined: "2025-10-01", actions: 25, rejectedActions: 1, status: "confirmed", mentalProfile: generateMentalProfile(3) },
      { id: "m4", name: "Michael Ross", email: "michael.ross@email.com", phone: "054-4567890", role: "Member", joined: "2025-10-12", actions: 12, rejectedActions: 0, status: "candidate", mentalProfile: generateMentalProfile(4) },
      { id: "m5", name: "Hannah Klein", email: "hannah.klein@email.com", phone: "052-5678901", role: "Co-Facilitator", joined: "2025-09-01", actions: 37, rejectedActions: 2, status: "confirmed", mentalProfile: generateMentalProfile(5) },
      { id: "m6", name: "Yael Stern", email: "yael.stern@email.com", phone: "050-6789012", role: "Member", joined: "2025-11-05", actions: 9, rejectedActions: 1, status: "confirmed", mentalProfile: generateMentalProfile(6) },
      { id: "m7", name: "Ari Goldberg", email: "ari.goldberg@email.com", phone: "054-7890123", role: "Member", joined: "2025-11-20", actions: 15, rejectedActions: 0, status: "rejected", mentalProfile: generateMentalProfile(7) },
      { id: "m8", name: "Noa Fischer", email: "noa.fischer@email.com", phone: "052-8901234", role: "Member", joined: "2026-01-10", actions: 6, rejectedActions: 0, status: "candidate", mentalProfile: generateMentalProfile(8) },
    ],
  },
  {
    id: "2",
    date: "2026-03-07",
    groupId: "GRP-002",
    groupTitle: "Mindfulness Meditation",
    description: "Weekly mindfulness sessions",
    groupType: "mixed",
    groupStyle: "open",
    groupTarget: "social",
    facilitatorId: "FAC-002",
    facilitatorName: "Dr. James Wilson",
    expectedMembers: 8,
    existingMembers: 6,
    meetingSchedule: { day: "Wednesday", hour: "10:00" },
    numberOfMembers: 6,
    lastGroupMeeting: "2026-03-05",
    members: [
      { id: "m9", name: "Daniel Katz", email: "daniel.katz@email.com", phone: "054-9012345", role: "Facilitator", joined: "2025-08-15", actions: 51, rejectedActions: 4, status: "confirmed", mentalProfile: generateMentalProfile(9) },
      { id: "m10", name: "Miriam Rosen", email: "miriam.rosen@email.com", phone: "052-0123456", role: "Member", joined: "2025-09-01", actions: 22, rejectedActions: 1, status: "confirmed", mentalProfile: generateMentalProfile(10) },
      { id: "m11", name: "Adam Shapiro", email: "adam.shapiro@email.com", phone: "050-1234567", role: "Member", joined: "2025-09-20", actions: 14, rejectedActions: 2, status: "confirmed", mentalProfile: generateMentalProfile(11) },
      { id: "m12", name: "Leah Friedman", email: "leah.friedman@email.com", phone: "054-2345678", role: "Co-Facilitator", joined: "2025-08-15", actions: 33, rejectedActions: 1, status: "confirmed", mentalProfile: generateMentalProfile(12) },
      { id: "m13", name: "Jonathan Weiss", email: "jonathan.weiss@email.com", phone: "052-3456789", role: "Member", joined: "2025-10-10", actions: 8, rejectedActions: 0, status: "candidate", mentalProfile: generateMentalProfile(13) },
      { id: "m14", name: "Talia Ben-David", email: "talia.bendavid@email.com", phone: "050-4567890", role: "Member", joined: "2025-12-01", actions: 5, rejectedActions: 0, status: "confirmed", mentalProfile: generateMentalProfile(14) },
    ],
  },
  {
    id: "3",
    date: "2026-03-06",
    groupId: "GRP-003",
    groupTitle: "Grief & Loss Support",
    description: "Supporting those experiencing loss",
    groupType: "chat",
    groupStyle: "closed",
    groupTarget: "community",
    facilitatorId: "FAC-003",
    facilitatorName: "Dr. Emily Chen",
    expectedMembers: 12,
    existingMembers: 10,
    meetingSchedule: { day: "Thursday", hour: "19:00" },
    numberOfMembers: 10,
    lastGroupMeeting: "2026-02-27",
    members: [
      { id: "m15", name: "Elena Petrova", email: "elena.petrova@email.com", phone: "054-5678901", role: "Facilitator", joined: "2025-07-01", actions: 64, rejectedActions: 5, status: "confirmed", mentalProfile: generateMentalProfile(15) },
      { id: "m16", name: "Marco Bianchi", email: "marco.bianchi@email.com", phone: "052-6789012", role: "Co-Facilitator", joined: "2025-07-01", actions: 45, rejectedActions: 3, status: "confirmed", mentalProfile: generateMentalProfile(16) },
      { id: "m17", name: "Sophie Durand", email: "sophie.durand@email.com", phone: "050-7890123", role: "Member", joined: "2025-08-10", actions: 28, rejectedActions: 2, status: "confirmed", mentalProfile: generateMentalProfile(17) },
      { id: "m18", name: "Lucas Martin", email: "lucas.martin@email.com", phone: "054-8901234", role: "Member", joined: "2025-08-25", actions: 19, rejectedActions: 1, status: "confirmed", mentalProfile: generateMentalProfile(18) },
      { id: "m19", name: "Amira Hassan", email: "amira.hassan@email.com", phone: "052-9012345", role: "Member", joined: "2025-09-15", actions: 31, rejectedActions: 2, status: "confirmed", mentalProfile: generateMentalProfile(19) },
      { id: "m20", name: "Olga Smirnova", email: "olga.smirnova@email.com", phone: "050-0123456", role: "Member", joined: "2025-10-01", actions: 16, rejectedActions: 0, status: "confirmed", mentalProfile: generateMentalProfile(20) },
      { id: "m21", name: "Felix Braun", email: "felix.braun@email.com", phone: "054-1234568", role: "Member", joined: "2025-10-20", actions: 11, rejectedActions: 1, status: "candidate", mentalProfile: generateMentalProfile(21) },
      { id: "m22", name: "Maria Garcia", email: "maria.garcia@email.com", phone: "052-2345679", role: "Member", joined: "2025-11-05", actions: 23, rejectedActions: 0, status: "confirmed", mentalProfile: generateMentalProfile(22) },
      { id: "m23", name: "Kenji Tanaka", email: "kenji.tanaka@email.com", phone: "050-3456780", role: "Member", joined: "2025-12-01", actions: 7, rejectedActions: 0, status: "candidate", mentalProfile: generateMentalProfile(23) },
      { id: "m24", name: "Laura Schmidt", email: "laura.schmidt@email.com", phone: "054-4567891", role: "Member", joined: "2026-01-15", actions: 3, rejectedActions: 0, status: "confirmed", mentalProfile: generateMentalProfile(24) },
    ],
  },
];

function MembersTable({ 
  members, 
  t, 
  onStatusChange,
}: { 
  members: GroupMember[]; 
  t: GroupManagementTranslations;
  onStatusChange?: (memberId: string, status: MemberStatus) => void;
}) {
  const [selectedMember, setSelectedMember] = useState<GroupMember | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleViewProfile = (member: GroupMember) => {
    setSelectedMember(member);
    setProfileOpen(true);
  };

  if (!members || members.length === 0) {
    return (
      <div className="text-center py-6 text-muted-foreground text-sm">
        {t.gmNoMembers}
      </div>
    );
  }

  return (
    <>
    <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-foreground">
            Mental Profile Score: {selectedMember?.name}
          </DialogTitle>
          <DialogDescription className="sr-only">
            View emotional state, relationships, and personal needs scores
          </DialogDescription>
        </DialogHeader>
        {selectedMember && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-primary/10">
                  <th className="border border-border px-3 py-2 text-left font-semibold text-foreground">Emotional State</th>
                  <th className="border border-border px-3 py-2 text-center font-semibold text-foreground w-16">Score</th>
                  <th className="border border-border px-3 py-2 text-left font-semibold text-foreground">Relationships</th>
                  <th className="border border-border px-3 py-2 text-center font-semibold text-foreground w-16">Score</th>
                  <th className="border border-border px-3 py-2 text-left font-semibold text-foreground">Personal Needs</th>
                  <th className="border border-border px-3 py-2 text-center font-semibold text-foreground w-16">Score</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Anxiety</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.anxiety}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Home</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.relationships.home}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Connect</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.personalNeeds.connect}</td>
                </tr>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Depression</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.depression}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Family</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.relationships.family}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Safety</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.personalNeeds.safety}</td>
                </tr>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Loneliness</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.loneliness}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Work</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.relationships.work}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Autonomy</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.personalNeeds.autonomy}</td>
                </tr>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Anger</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.anger}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Social</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.relationships.social}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Compete</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.personalNeeds.compete}</td>
                </tr>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Identity</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.identity}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Close friends</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.relationships.closeFriends}</td>
                  <td className="border border-border px-3 py-2 text-foreground">Purpose & Meaning</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.personalNeeds.purposeMeaning}</td>
                </tr>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Shame, Guilty</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.shameGuilty}</td>
                  <td className="border border-border px-3 py-2 text-foreground"></td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground"></td>
                  <td className="border border-border px-3 py-2 text-foreground">Self-Worth</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.personalNeeds.selfWorth}</td>
                </tr>
                <tr>
                  <td className="border border-border px-3 py-2 text-foreground">Confusion</td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground">{selectedMember.mentalProfile.emotionalState.confusion}</td>
                  <td className="border border-border px-3 py-2 text-foreground"></td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground"></td>
                  <td className="border border-border px-3 py-2 text-foreground"></td>
                  <td className="border border-border px-3 py-2 text-center font-medium text-foreground"></td>
                </tr>
                <tr className="bg-secondary/40">
                  <td className="border border-border px-3 py-2 font-semibold text-foreground">Average</td>
                  <td className="border border-border px-3 py-2 text-center font-bold text-foreground">
                    {(Object.values(selectedMember.mentalProfile.emotionalState).reduce((a, b) => a + b, 0) / 7).toFixed(1)}
                  </td>
                  <td className="border border-border px-3 py-2 font-semibold text-foreground">Average</td>
                  <td className="border border-border px-3 py-2 text-center font-bold text-foreground">
                    {(Object.values(selectedMember.mentalProfile.relationships).reduce((a, b) => a + b, 0) / 5).toFixed(1)}
                  </td>
                  <td className="border border-border px-3 py-2 font-semibold text-foreground">Average</td>
                  <td className="border border-border px-3 py-2 text-center font-bold text-foreground">
                    {(Object.values(selectedMember.mentalProfile.personalNeeds).reduce((a, b) => a + b, 0) / 6).toFixed(1)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </DialogContent>
    </Dialog>
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-secondary/60 border-b border-border">
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              {t.gmMemberName}
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              E-mail
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              Phone No.
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              {t.gmMemberJoined}
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              {t.gmMemberActions}
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              {t.gmMemberRejectedActions}
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              {t.gmMemberStatus}
            </th>
            <th className="text-start px-4 py-2.5 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
              {t.gmMemberProfile}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {members.map((member) => (
            <tr key={member.id} className="hover:bg-secondary/30 transition-colors">
              <td className="px-4 py-2.5 text-foreground font-medium">
                {member.name}
              </td>
              <td className="px-4 py-2.5 text-foreground">
                {member.email}
              </td>
              <td className="px-4 py-2.5 text-foreground">
                {member.phone}
              </td>
              <td className="px-4 py-2.5 text-muted-foreground">
                {member.joined}
              </td>
              <td className="px-4 py-2.5 text-foreground font-medium">
                {member.actions}
              </td>
              <td className="px-4 py-2.5 text-foreground">
                {member.rejectedActions}
              </td>
              <td className="px-4 py-2.5">
                <select
                  value={member.status}
                  onChange={(e) => onStatusChange?.(member.id, e.target.value as MemberStatus)}
                  className="rounded-md border border-input bg-background px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-ring/30"
                >
                  <option value="candidate">{t.gmStatusCandidate}</option>
                  <option value="confirmed">{t.gmStatusConfirmed}</option>
                  <option value="rejected">{t.gmStatusRejected}</option>
                </select>
              </td>
              <td className="px-4 py-2.5">
                <button
                  onClick={() => handleViewProfile(member)}
                  className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 hover:underline transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  {t.gmMemberProfile}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

function FieldRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
      <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
        {label}
      </span>
      <span className="text-sm text-foreground">{value}</span>
    </div>
  );
}

const DAYS_OF_WEEK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const HOURS = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

function GroupCard({ 
  group, 
  t, 
  onUpdateGroup,
  onStatusChange,
  onEnterGroupChat,
  onSelectFromWaitingList,
}: { 
  group: GroupData; 
  t: GroupManagementTranslations;
  onUpdateGroup?: (groupId: string, updatedData: Partial<GroupData>) => void;
  onStatusChange?: (groupId: string, memberId: string, status: MemberStatus) => void;
  onEnterGroupChat?: (groupId: string) => void;
  onSelectFromWaitingList?: (groupId: string) => void;
}) {
  const [membersOpen, setMembersOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  const [editTitle, setEditTitle] = useState(group.groupTitle);
  const [editDescription, setEditDescription] = useState(group.description || "");
  const [editGroupType, setEditGroupType] = useState(group.groupType);
  const [editGroupStyle, setEditGroupStyle] = useState(group.groupStyle);
  const [editGroupTarget, setEditGroupTarget] = useState(group.groupTarget);
  const [editExpectedMembers, setEditExpectedMembers] = useState(String(group.expectedMembers));
  const [editMeetingDay, setEditMeetingDay] = useState(group.meetingSchedule.day);
  const [editMeetingHour, setEditMeetingHour] = useState(group.meetingSchedule.hour);

  const getGroupTypeLabel = (type: string) => {
    switch (type) {
      case "chat": return t.gmGroupTypeChat;
      case "video": return t.gmGroupTypeVideo;
      case "mixed": return t.gmGroupTypeMixed;
      default: return type;
    }
  };

  const getGroupStyleLabel = (style: GroupStyle) => {
    switch (style) {
      case "closed": return t.gmGroupStyleClosed;
      case "open": return t.gmGroupStyleOpen;
      default: return style;
    }
  };

  const getGroupTargetLabel = (target: GroupTarget) => {
    switch (target) {
      case "support": return t.gmGroupTargetSupport;
      case "social": return t.gmGroupTargetSocial;
      case "community": return t.gmGroupTargetCommunity;
      case "organization": return t.gmGroupTargetOrganization;
      default: return target;
    }
  };

  const getDayLabel = (day: string) => {
    const dayMap: Record<string, string> = {
      Sunday: t.gmSunday,
      Monday: t.gmMonday,
      Tuesday: t.gmTuesday,
      Wednesday: t.gmWednesday,
      Thursday: t.gmThursday,
      Friday: t.gmFriday,
      Saturday: t.gmSaturday,
    };
    return dayMap[day] || day;
  };

  const handleSaveChanges = () => {
    onUpdateGroup?.(group.id, {
      groupTitle: editTitle,
      description: editDescription || undefined,
      groupType: editGroupType,
      groupStyle: editGroupStyle,
      groupTarget: editGroupTarget,
      expectedMembers: parseInt(editExpectedMembers) || group.expectedMembers,
      meetingSchedule: { day: editMeetingDay, hour: editMeetingHour },
    });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(group.groupTitle);
    setEditDescription(group.description || "");
    setEditGroupType(group.groupType);
    setEditGroupStyle(group.groupStyle);
    setEditGroupTarget(group.groupTarget);
    setEditExpectedMembers(String(group.expectedMembers));
    setEditMeetingDay(group.meetingSchedule.day);
    setEditMeetingHour(group.meetingSchedule.hour);
    setIsEditing(false);
  };

  const inputClass = "flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow";
  const selectClass = "flex-1 rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow";

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex flex-col gap-3 p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
              {t.gmDate}
            </span>
            <span className="text-sm text-foreground">{group.date}</span>
          </div>
          <button
            onClick={() => onEnterGroupChat?.(group.id)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-colors bg-card text-card-foreground border-border hover:bg-secondary hover:border-primary/30 active:bg-primary active:text-primary-foreground active:border-primary mt-2 sm:mt-0"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Enter Group Chat</span>
          </button>
        </div>
        <div className="w-full h-px bg-border" />
        <FieldRow label={t.gmGroupId} value={group.groupId} />
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupTitle}
          </span>
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className={inputClass}
            />
          ) : (
            <span className="text-sm text-foreground">{group.groupTitle}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <FieldRow label={`${t.gmFacilitatorId} / ${t.gmFacilitatorName}`} value={`${group.facilitatorId} / ${group.facilitatorName}`} />
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmDescription}
          </span>
          {isEditing ? (
            <input
              type="text"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder={t.gmDescriptionPlaceholder}
              className={inputClass}
            />
          ) : (
            <span className="text-sm text-foreground">{group.description || "—"}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupType}
          </span>
          {isEditing ? (
            <select
              value={editGroupType}
              onChange={(e) => setEditGroupType(e.target.value as "chat" | "video" | "mixed")}
              className={selectClass}
            >
              <option value="chat">{t.gmGroupTypeChat}</option>
              <option value="video">{t.gmGroupTypeVideo}</option>
              <option value="mixed">{t.gmGroupTypeMixed}</option>
            </select>
          ) : (
            <span className="text-sm text-foreground">{getGroupTypeLabel(group.groupType)}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupStyle}
          </span>
          {isEditing ? (
            <select
              value={editGroupStyle}
              onChange={(e) => setEditGroupStyle(e.target.value as GroupStyle)}
              className={selectClass}
            >
              <option value="closed">{t.gmGroupStyleClosed}</option>
              <option value="open">{t.gmGroupStyleOpen}</option>
            </select>
          ) : (
            <span className="text-sm text-foreground">{getGroupStyleLabel(group.groupStyle)}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupTarget}
          </span>
          {isEditing ? (
            <select
              value={editGroupTarget}
              onChange={(e) => setEditGroupTarget(e.target.value as GroupTarget)}
              className={selectClass}
            >
              <option value="support">{t.gmGroupTargetSupport}</option>
              <option value="social">{t.gmGroupTargetSocial}</option>
              <option value="community">{t.gmGroupTargetCommunity}</option>
              <option value="organization">{t.gmGroupTargetOrganization}</option>
            </select>
          ) : (
            <span className="text-sm text-foreground">{getGroupTargetLabel(group.groupTarget)}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmExpectedMembers}
          </span>
          {isEditing ? (
            <input
              type="number"
              value={editExpectedMembers}
              onChange={(e) => setEditExpectedMembers(e.target.value)}
              className={inputClass}
              min="1"
            />
          ) : (
            <span className="text-sm text-foreground">{group.expectedMembers}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <FieldRow label={t.gmExistingMembers} value={String(group.existingMembers)} />
        <div className="w-full h-px bg-border" />
        <FieldRow label={t.gmNoOfMembers} value={String(group.numberOfMembers)} />
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmMeetingDays}
          </span>
          {isEditing ? (
            <div className="flex flex-1 gap-2">
              <select
                value={editMeetingDay}
                onChange={(e) => setEditMeetingDay(e.target.value)}
                className={selectClass}
              >
                {DAYS_OF_WEEK.map((day) => (
                  <option key={day} value={day}>
                    {getDayLabel(day)}
                  </option>
                ))}
              </select>
              <select
                value={editMeetingHour}
                onChange={(e) => setEditMeetingHour(e.target.value)}
                className="w-24 rounded-lg border border-input bg-background px-3 py-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
              >
                {HOURS.map((hour) => (
                  <option key={hour} value={hour}>
                    {hour}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <span className="text-sm text-foreground">{`${getDayLabel(group.meetingSchedule.day)}, ${group.meetingSchedule.hour}`}</span>
          )}
        </div>
        <div className="w-full h-px bg-border" />
        <FieldRow label={t.gmLastGroupMeeting} value={group.lastGroupMeeting} />
      </div>

      <div className="border-t border-border">
        <div className="flex items-center justify-between px-5 py-3.5">
          <button
            onClick={() => setMembersOpen(!membersOpen)}
            className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
          >
            <Users className="h-4 w-4 text-primary" />
            {t.gmMembersList}
            <span className="flex items-center gap-1 text-muted-foreground text-xs font-normal">
              ({membersOpen ? t.gmCloseList : t.gmOpenList})
              {membersOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </span>
          </button>
          <button
            onClick={() => onSelectFromWaitingList?.(group.id)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border transition-colors bg-card text-card-foreground border-border hover:bg-secondary hover:border-primary/30 active:bg-primary active:text-primary-foreground active:border-primary"
          >
            <UserPlus className="h-4 w-4" />
            {t.gmSelectFromWaitingList}
          </button>
        </div>

        {membersOpen && (
          <div className="px-5 pb-5">
            <MembersTable
              members={group.members}
              t={t}
              onStatusChange={(memberId, status) => onStatusChange?.(group.id, memberId, status)}
            />
          </div>
        )}
      </div>

      <div className="border-t border-border bg-secondary/20 px-5 py-3 flex justify-end gap-2">
        {isEditing ? (
          <>
            <button
              onClick={handleCancelEdit}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              <X className="h-4 w-4" />
              {t.gmCancelNewGroup}
            </button>
            <button
              onClick={handleSaveChanges}
              className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Pencil className="h-4 w-4" />
              {t.gmUpdateGroup}
            </button>
          </>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold bg-accent text-accent-foreground hover:bg-accent/90 transition-colors"
          >
            <Pencil className="h-4 w-4" />
            {t.gmUpdateGroup}
          </button>
        )}
      </div>
    </div>
  );
}

interface NewMemberEntry {
  id: string;
  name: string;
  email: string;
  phone: string;
}

function NewGroupForm({
  t,
  onCancel,
  onCreate,
  currentFacilitatorId,
  currentFacilitatorName,
}: {
  t: GroupManagementTranslations;
  onCancel: () => void;
  onCreate: (data: {
    title: string;
    facilitator: string;
    description: string;
    groupType: "chat" | "video" | "mixed";
    groupStyle: GroupStyle;
    groupTarget: GroupTarget;
    facilitatorId: string;
    expectedMembers: number;
    meetingDay: string;
    meetingHour: string;
    existingMembers: NewMemberEntry[];
  }) => void;
  currentFacilitatorId: string;
  currentFacilitatorName: string;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [groupType, setGroupType] = useState<"chat" | "video" | "mixed">("chat");
  const [groupStyle, setGroupStyle] = useState<GroupStyle>("closed");
  const [groupTarget, setGroupTarget] = useState<GroupTarget>("support");
  const [expectedMembers, setExpectedMembers] = useState("");
  const [meetingDay, setMeetingDay] = useState("Monday");
  const [meetingHour, setMeetingHour] = useState("10:00");
  const [existingMembers, setExistingMembers] = useState<NewMemberEntry[]>([]);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberPhone, setNewMemberPhone] = useState("");

  const getDayLabel = (day: string) => {
    const dayMap: Record<string, string> = {
      Sunday: t.gmSunday,
      Monday: t.gmMonday,
      Tuesday: t.gmTuesday,
      Wednesday: t.gmWednesday,
      Thursday: t.gmThursday,
      Friday: t.gmFriday,
      Saturday: t.gmSaturday,
    };
    return dayMap[day] || day;
  };

  const handleAddMember = () => {
    if (!newMemberName.trim()) return;
    setExistingMembers((prev) => [
      ...prev,
      { id: `new-${Date.now()}`, name: newMemberName.trim(), email: newMemberEmail.trim(), phone: newMemberPhone.trim() },
    ]);
    setNewMemberName("");
    setNewMemberEmail("");
    setNewMemberPhone("");
  };

  const handleRemoveMember = (id: string) => {
    setExistingMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const handleSubmit = () => {
    if (!title.trim()) return;
    onCreate({
      title: title.trim(),
      facilitator: currentFacilitatorName,
      description: description.trim(),
      groupType,
      groupStyle,
      groupTarget,
      facilitatorId: currentFacilitatorId,
      expectedMembers: parseInt(expectedMembers) || 0,
      meetingDay,
      meetingHour,
      existingMembers,
    });
    setTitle("");
    setDescription("");
    setGroupType("chat");
    setGroupStyle("closed");
    setGroupTarget("support");
    setExpectedMembers("");
    setMeetingDay("Monday");
    setMeetingHour("10:00");
    setExistingMembers([]);
  };

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between bg-primary/5 px-5 py-4 border-b border-border">
        <h3 className="text-base font-semibold text-foreground">
          {t.gmNewGroupHeading}
        </h3>
        <button
          onClick={onCancel}
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
        >
          <X className="h-4 w-4" />
          {t.gmCancelNewGroup}
        </button>
      </div>

      <div className="flex flex-col gap-4 p-5">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupTitleInput}
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={t.gmGroupTitlePlaceholder}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          />
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <span className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmFacilitatorId} / {t.gmFacilitatorName}
          </span>
          <span className="text-sm text-foreground">
            {currentFacilitatorId} / {currentFacilitatorName}
          </span>
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmDescription}
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={t.gmDescriptionPlaceholder}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          />
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupType}
          </label>
          <select
            value={groupType}
            onChange={(e) => setGroupType(e.target.value as "chat" | "video" | "mixed")}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          >
            <option value="chat">{t.gmGroupTypeChat}</option>
            <option value="video">{t.gmGroupTypeVideo}</option>
            <option value="mixed">{t.gmGroupTypeMixed}</option>
          </select>
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupStyle}
          </label>
          <select
            value={groupStyle}
            onChange={(e) => setGroupStyle(e.target.value as GroupStyle)}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          >
            <option value="closed">{t.gmGroupStyleClosed}</option>
            <option value="open">{t.gmGroupStyleOpen}</option>
          </select>
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmGroupTarget}
          </label>
          <select
            value={groupTarget}
            onChange={(e) => setGroupTarget(e.target.value as GroupTarget)}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
          >
            <option value="support">{t.gmGroupTargetSupport}</option>
            <option value="social">{t.gmGroupTargetSocial}</option>
            <option value="community">{t.gmGroupTargetCommunity}</option>
            <option value="organization">{t.gmGroupTargetOrganization}</option>
          </select>
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmExpectedMembers}
          </label>
          <input
            type="number"
            value={expectedMembers}
            onChange={(e) => setExpectedMembers(e.target.value)}
            placeholder={t.gmExpectedMembersPlaceholder}
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
            min="1"
          />
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
          <label className="text-sm font-semibold text-muted-foreground min-w-[160px] shrink-0">
            {t.gmMeetingDays}
          </label>
          <div className="flex flex-1 gap-2">
            <select
              value={meetingDay}
              onChange={(e) => setMeetingDay(e.target.value)}
              className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
            >
              {DAYS_OF_WEEK.map((day) => (
                <option key={day} value={day}>
                  {getDayLabel(day)}
                </option>
              ))}
            </select>
            <select
              value={meetingHour}
              onChange={(e) => setMeetingHour(e.target.value)}
              className="w-24 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
            >
              {HOURS.map((hour) => (
                <option key={hour} value={hour}>
                  {hour}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="w-full h-px bg-border" />
        <div className="flex flex-col gap-3">
          <label className="text-sm font-semibold text-muted-foreground">
            {t.gmAddExistingMembers}
          </label>
          <div className="rounded-lg border border-border bg-secondary/20 p-4">
            <div className="flex flex-col sm:flex-row gap-2 mb-3">
              <input
                type="text"
                value={newMemberName}
                onChange={(e) => setNewMemberName(e.target.value)}
                placeholder={t.gmMemberNamePh}
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
              />
              <input
                type="email"
                value={newMemberEmail}
                onChange={(e) => setNewMemberEmail(e.target.value)}
                placeholder="E-mail"
                className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
              />
              <input
                type="tel"
                value={newMemberPhone}
                onChange={(e) => setNewMemberPhone(e.target.value)}
                placeholder="Phone No."
                className="sm:w-36 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 transition-shadow"
              />
              <button
                type="button"
                onClick={handleAddMember}
                disabled={!newMemberName.trim()}
                className="rounded-lg px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                {t.gmAddMember}
              </button>
            </div>

            {existingMembers.length > 0 && (
              <div className="overflow-x-auto rounded-lg border border-border bg-card">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-secondary/60 border-b border-border">
                      <th className="text-start px-3 py-2 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
                        {t.gmMemberName}
                      </th>
                      <th className="text-start px-3 py-2 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
                        E-mail
                      </th>
                      <th className="text-start px-3 py-2 font-semibold text-muted-foreground text-xs uppercase tracking-wider">
                        Phone No.
                      </th>
                      <th className="w-20"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {existingMembers.map((member) => (
                      <tr key={member.id} className="hover:bg-secondary/30 transition-colors">
                        <td className="px-3 py-2 text-foreground">{member.name}</td>
                        <td className="px-3 py-2 text-foreground">{member.email}</td>
                        <td className="px-3 py-2 text-foreground">{member.phone}</td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => handleRemoveMember(member.id)}
                            className="text-destructive hover:text-destructive/80 transition-colors"
                            title={t.gmRemoveMember}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-secondary/20 px-5 py-4 flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={!title.trim()}
          className="flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          <Plus className="h-4 w-4" />
          {t.gmCreateGroup}
        </button>
      </div>
    </div>
  );
}

export function GroupManagementContent({
  translations: t,
}: {
  translations: GroupManagementTranslations;
}) {
  const [groups, setGroups] = useState<GroupData[]>(SAMPLE_GROUPS);
  const [showNewGroup, setShowNewGroup] = useState(false);

  const handleUpdateGroup = (groupId: string, updatedData: Partial<GroupData>) => {
    setGroups((prev) =>
      prev.map((group) => {
        if (group.id !== groupId) return group;
        return {
          ...group,
          ...updatedData,
        };
      })
    );
  };

  const handleStatusChange = (groupId: string, memberId: string, status: MemberStatus) => {
    setGroups((prev) =>
      prev.map((group) => {
        if (group.id !== groupId) return group;
        return {
          ...group,
          members: group.members.map((member) =>
            member.id === memberId ? { ...member, status } : member
          ),
        };
      })
    );
  };


  const handleEnterGroupChat = (groupId: string) => {
    alert(`Entering group chat: ${groupId}`);
  };

  const handleSelectFromWaitingList = (groupId: string) => {
    alert(`Select members from waiting list for group: ${groupId}`);
  };
  
  const handleCreateGroup = (data: {
    title: string;
    facilitator: string;
    description: string;
    groupType: "chat" | "video" | "mixed";
    groupStyle: GroupStyle;
    groupTarget: GroupTarget;
    facilitatorId: string;
    expectedMembers: number;
    meetingDay: string;
    meetingHour: string;
    existingMembers: NewMemberEntry[];
  }) => {
    const newGroup: GroupData = {
      id: String(groups.length + 1),
      date: new Date().toISOString().split("T")[0],
      groupId: `GRP-${String(groups.length + 1).padStart(3, "0")}`,
      groupTitle: data.title,
      description: data.description || undefined,
      groupType: data.groupType,
      groupStyle: data.groupStyle,
      groupTarget: data.groupTarget,
      facilitatorId: data.facilitatorId,
      facilitatorName: data.facilitator,
      expectedMembers: data.expectedMembers || 10,
      existingMembers: data.existingMembers.length,
      meetingSchedule: { day: data.meetingDay, hour: data.meetingHour },
      numberOfMembers: data.existingMembers.length,
      lastGroupMeeting: "—",
      members: data.existingMembers.map((m, index) => ({
        id: m.id,
        name: m.name,
        email: m.email,
        phone: m.phone,
        role: index === 0 ? "Co-Facilitator" : "Member",
        joined: new Date().toISOString().split("T")[0],
        actions: 0,
        rejectedActions: 0,
        status: "candidate" as MemberStatus,
      })),
    };
    setGroups((prev) => [newGroup, ...prev]);
    setShowNewGroup(false);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">{t.groupManagement}</h2>
        {!showNewGroup && (
          <button
            onClick={() => setShowNewGroup(true)}
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4" />
            {t.gmStartNewGroup}
          </button>
        )}
      </div>

      {showNewGroup && (
        <NewGroupForm
          t={t}
          onCancel={() => setShowNewGroup(false)}
          onCreate={handleCreateGroup}
          currentFacilitatorId="FAC-001"
          currentFacilitatorName="Dr. Sarah Mitchell"
        />
      )}

      <div className="flex flex-col gap-4">
        {groups.map((group) => (
          <GroupCard
            key={group.id}
            group={group}
            t={t}
            onUpdateGroup={handleUpdateGroup}
            onStatusChange={handleStatusChange}
            onEnterGroupChat={handleEnterGroupChat}
            onSelectFromWaitingList={handleSelectFromWaitingList}
          />
        ))}
      </div>
    </div>
  );
}
