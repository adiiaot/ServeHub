"use client";

import { useDemoData } from "@/hooks/use-demo-data";
import { useDemoSession } from "@/hooks/use-demo-session";
import { useState } from "react";
import { Building2, ToggleLeft, ToggleRight, UsersRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { demoRepository } from "@/modules/marketplace/repository";
import { createProviderNotification, withBookingNotification } from "@/modules/notifications/events";
import { updateProviderVerification, type ProviderVerificationStatus } from "@/modules/providers/verification";
import { BrowserDemoSessionStore } from "@/modules/authentication/demo-auth";

export function AdminUsers() {
  const dataset = useDemoData();
  const session = useDemoSession();
  const [message, setMessage] = useState("");

  function toggleUser(userId: string) {
    try {
      const current = demoRepository.read();
      if (session.identity?.role !== "admin") throw new Error("Administrator demo role required.");
      const users = current.users.map((user) => user.id === userId && user.role !== "admin" ? { ...user, isActive: !user.isActive } : user);
      demoRepository.save({ ...current, users });
      setMessage("");
    } catch {
      setMessage("Account status could not be changed in this browser demo.");
    }
  }

  return (
    <>
      {message && <p className="form-error" role="alert">{message}</p>}
      <Card className="records-card">
        <div className="admin-list-heading"><UsersRound size={18} /><div><strong>Demo accounts</strong><small>All records are synthetic; no passwords are stored.</small></div></div>
        <div className="table-scroll"><table className="records-table"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Created</th><th>Action</th></tr></thead><tbody>
          {dataset.users.map((user) => <tr key={user.id}><td>{user.displayName}</td><td>{user.email}</td><td><Badge variant="neutral">{user.role}</Badge></td><td><Badge variant={user.isActive ? "positive" : "danger"}>{user.isActive ? "Active" : "Suspended"}</Badge></td><td>{new Date(user.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</td><td>{user.role !== "admin" && <button className="quiet-action" type="button" onClick={() => toggleUser(user.id)}>{user.isActive ? <><ToggleLeft size={14} /> Suspend</> : <><ToggleRight size={14} /> Reactivate</>}</button>}</td></tr>)}
        </tbody></table></div>
      </Card>
    </>
  );
}

export function AdminProviders() {
  const dataset = useDemoData();
  const [message, setMessage] = useState("");

  function setVerificationStatus(providerId: string, status: ProviderVerificationStatus) {
    try {
      const current = demoRepository.read();
      const identity = new BrowserDemoSessionStore().read();
      if (!identity || identity.role !== "admin") throw new Error("Administrator demo role required.");
      const now = new Date().toISOString();
      const updated = updateProviderVerification(current, providerId, status, identity, now);
      const notificationKind = status === "approved" ? "provider_approved" : status === "rejected" ? "provider_rejected" : null;
      if (notificationKind) {
        const notification = createProviderNotification(current, providerId, notificationKind, identity.userId, now, `notification_${crypto.randomUUID().replaceAll("-", "")}`);
        demoRepository.save(withBookingNotification(updated, notification));
      } else {
        demoRepository.save(updated);
      }
      setMessage("");
    } catch {
      setMessage("The synthetic provider review state could not be changed in this browser demo.");
    }
  }

  return (
    <>
    <p className="verification-disclaimer">Review controls change synthetic demo state only. No documents are collected and no real-world verification is performed.</p>
    {message && <p className="form-error" role="alert">{message}</p>}
    <div className="admin-provider-grid" data-tour="admin-provider-review">
      {dataset.providers.map((provider) => {
        const user = dataset.users.find((item) => item.id === provider.userId);
        const listings = dataset.listings.filter((item) => item.providerId === provider.id);
        return (
          <Card className="admin-provider-card" key={provider.id}>
            <div className="admin-list-heading"><Building2 size={18} /><div><strong>{provider.businessName}</strong><small>{user?.displayName} · {provider.locationLabel}</small></div></div>
            <p>{provider.summary}</p>
            <div className="admin-provider-statuses"><Badge variant={provider.verificationStatus === "approved" ? "positive" : provider.verificationStatus === "rejected" ? "danger" : "warning"}>{provider.verificationStatus === "approved" ? "Demo approved" : provider.verificationStatus === "rejected" ? "Demo review rejected" : "Pending review"}</Badge><Badge variant={provider.isAvailable ? "positive" : "neutral"}>{provider.isAvailable ? "Accepting requests" : "Paused"}</Badge><span>{listings.length} synthetic listings</span><Badge variant={user?.isActive ? "positive" : "danger"}>{user?.isActive ? "Account active" : "Account suspended"}</Badge></div>
            <div className="verification-actions" aria-label={`Synthetic review actions for ${provider.businessName}`}>
              <button className="quiet-action" type="button" onClick={() => setVerificationStatus(provider.id, "pending")}>Mark pending</button>
              <button className="primary-action" type="button" onClick={() => setVerificationStatus(provider.id, "approved")}>Approve demo profile</button>
              <button className="quiet-action" type="button" onClick={() => setVerificationStatus(provider.id, "rejected")}>Reject demo profile</button>
            </div>
          </Card>
        );
      })}
    </div>
    </>
  );
}
