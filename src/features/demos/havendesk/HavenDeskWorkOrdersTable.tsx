import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { WorkOrderItem, WorkOrderPriority, WorkOrderStatus } from './types';

export interface HavenDeskWorkOrdersTableProps {
  orders: WorkOrderItem[];
  onCycleStatus: (order: WorkOrderItem) => void;
  onViewAll: () => void;
}

const PRIORITY_TONE: Record<WorkOrderPriority, string> = {
  High: 'hdesk-pill--red',
  Medium: 'hdesk-pill--amber',
  Low: 'hdesk-pill--green',
};

const STATUS_TONE: Record<WorkOrderStatus, string> = {
  'In Progress': 'hdesk-pill--blue',
  Pending: 'hdesk-pill--amber',
  Completed: 'hdesk-pill--green',
};

export const HavenDeskWorkOrdersTable: React.FC<HavenDeskWorkOrdersTableProps> = ({
  orders,
  onCycleStatus,
  onViewAll,
}) => (
  <section className="hdesk-card" aria-label="Recent work orders">
    <div className="hdesk-card-head">
      <h2>Recent Work Orders</h2>
      <button type="button" className="hdesk-link-btn" onClick={onViewAll}>
        <span>View all</span>
        <ArrowRight size={13} aria-hidden="true" />
      </button>
    </div>

    <div className="hdesk-table-wrap">
      <table className="hdesk-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: 'center', color: 'var(--hd-muted)', padding: 18 }}>
                No matching work orders found.
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr
                key={order.id}
                onClick={() => onCycleStatus(order)}
                title="Click to cycle status"
              >
                <td style={{ fontWeight: 600 }}>{order.id}</td>
                <td>{order.title}</td>
                <td>
                  <span className={`hdesk-pill ${PRIORITY_TONE[order.priority]}`}>
                    {order.priority}
                  </span>
                </td>
                <td>
                  <span className={`hdesk-pill ${STATUS_TONE[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td style={{ color: 'var(--hd-muted)' }}>{order.date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </section>
);
