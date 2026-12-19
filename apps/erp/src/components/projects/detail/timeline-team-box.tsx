import { EditableField } from './editable-field';
import { Calendar } from 'lucide-react';
import { FormSection, FORM_GRID } from './form-section';

interface TimelineTeamBoxProps {
  projectId: string;
  project: {
    order_date: string | null;
    planned_start_date: string | null;
    planned_end_date: string | null;
    actual_start_date: string | null;
    actual_end_date: string | null;
    commissioned_date: string | null;
    project_manager_id: string | null;
    site_supervisor_id: string | null;
  };
  employees: { id: string; full_name: string }[];
}

export function TimelineTeamBox({ projectId, project, employees }: TimelineTeamBoxProps) {
  const employeeOptions = employees.map((e) => ({ value: e.id, label: e.full_name }));

  return (
    <FormSection icon={Calendar} title="Timeline & Team">
      <div className={FORM_GRID}>
        <EditableField boxed projectId={projectId} field="order_date" label="Order Date" value={project.order_date} type="date" />
        <EditableField boxed projectId={projectId} field="planned_start_date" label="Planned Start" value={project.planned_start_date} type="date" />
        <EditableField boxed projectId={projectId} field="planned_end_date" label="Planned End" value={project.planned_end_date} type="date" />
        <EditableField boxed projectId={projectId} field="actual_start_date" label="Actual Start" value={project.actual_start_date} type="date" />
        <EditableField boxed projectId={projectId} field="actual_end_date" label="Actual End" value={project.actual_end_date} type="date" />
        <EditableField boxed projectId={projectId} field="commissioned_date" label="Commissioned" value={project.commissioned_date} type="date" />
        <EditableField boxed projectId={projectId} field="project_manager_id" label="Project Manager" value={project.project_manager_id} type="select" options={employeeOptions} placeholder="Unassigned" />
        <EditableField boxed projectId={projectId} field="site_supervisor_id" label="Site Supervisor" value={project.site_supervisor_id} type="select" options={employeeOptions} placeholder="Unassigned" />
      </div>
    </FormSection>
  );
}
