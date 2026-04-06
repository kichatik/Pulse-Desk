'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import React from 'react';

import { useAuth } from '@/hooks/useAuth';
import { useWorkspaceRole } from '@/hooks/useWorkspaceRole';

import NotificationBell from './NotificationBell';
import UserMenu from './UserMenu';

export default function Navbar() {
  const { user, isLoading } = useAuth();
  const params = useParams();
  const workspaceId = params?.workspaceId as string | undefined;
  const { role, isOwner, isFrozen } = useWorkspaceRole(workspaceId);

  const canManageWorkspace = isOwner || role === 'admin' || role === 'moderator';

  return (
    <nav className="navbar" id="main-nav">
      <div className="navbar-inner">
        <Link href="/" className="navbar-brand">
          <div className="navbar-logo rounded-xl bg-[#1877F2] text-white flex items-center justify-center font-black shadow-sm">P</div>
          <span className="navbar-title">PulseDesk</span>
        </Link>

        <div className="navbar-actions">
          {isLoading ? (
            <div className="navbar-skeleton" />
          ) : user ? (
            <>
              {workspaceId ? (
                isFrozen ? (
                  user.role === 'admin' ? (
                    <Link href={`/w/${workspaceId}/suggestions/new`} className="btn btn-primary" id="new-suggestion-btn">Новый пост</Link>
                  ) : (
                    <button className="btn btn-primary" disabled id="frozen-suggestion-btn">Заморожено</button>
                  )
                ) : (
                  <Link href={`/w/${workspaceId}/suggestions/new`} className="btn btn-primary" id="new-suggestion-btn">Новый пост</Link>
                )
              ) : (
                <Link href="/create-workspace" className="btn btn-primary" id="new-workspace-btn">Новое пространство</Link>
              )}

              {canManageWorkspace && workspaceId && (
                <Link href={`/w/${workspaceId}/roadmap`} className="btn btn-ghost">Roadmap</Link>
              )}

              {canManageWorkspace && workspaceId && (
                <Link href={`/w/${workspaceId}/admin`} className="btn btn-ghost" id="admin-link">Админка</Link>
              )}

              {user.role === 'admin' && (
                <Link href="/admin" className="btn btn-ghost" id="admin-panel-link">Панель</Link>
              )}

              <NotificationBell />
              <UserMenu />
            </>
          ) : (
            <Link href="/auth/login" className="btn btn-primary" id="login-btn">Войти</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
