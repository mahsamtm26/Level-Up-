import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useGoalStore = create(
  persist(
    (set, get) => ({
      //state
      goals: [],
      kpis: [],
      tasks: [],
      activityLog: [],
      focusSessions: [],

      //actions

      setTheme: (themeName) => {
  set({ currentTheme: themeName });
 
  document.documentElement.setAttribute('data-theme', themeName);
},

      // --- ۱. GOAL ACTIONS ---
      addGoal: (newGoal) => set((state) => ({
        goals: [...state.goals, {
          id: Date.now(),
          progress: 0,
          status: "On Track",
          subTasks: [],
          linkedKpiIds: [],
          pinned: false,
          deadline: "",
          ...newGoal
        }]
      })),

      //delete goal and its linked tasks
      deleteGoal: (id) => set((state) => ({
        goals: state.goals.filter((g) => g.id !== id),
        tasks: state.tasks.filter((t) => t.goalId !== id)
      })),

      //update goal details (title, description, deadline, etc.)
      updateGoalDetails: (id, data) => set((state) => ({
        goals: state.goals.map((g) => (g.id === id ? { ...g, ...data } : g))
      })),

      updateGoalTitle: (id, title) => set((state) => ({
        goals: state.goals.map((g) => (g.id === id ? { ...g, title } : g))
      })),

      togglePinGoal: (id) => set((state) => ({
        goals: state.goals.map((g) => g.id === id ? { ...g, pinned: !g.pinned } : g)
      })),

      //calculate goal progress based on linked KPIs (weighted average)
      recalculateGoalProgress: (goalId, currentKpis) => {
        const goal = get().goals.find(g => g.id === goalId);
        if (!goal || !goal.linkedKpiIds || goal.linkedKpiIds.length === 0) return goal?.progress || 0;

        //filter only KPIs linked to this goal
        const myKpis = currentKpis.filter(k => goal.linkedKpiIds.includes(k.id));
        const totalWeight = myKpis.reduce((acc, k) => acc + (Number(k.weight) || 1), 0);
        
        //if total weight is zero (all KPIs have weight 0 or no KPIs), treat as equal weights
        if (totalWeight === 0) return 0;

        const weightedSum = myKpis.reduce((acc, k) => {
          const completion = k.current / k.target;
          return acc + (completion * (Number(k.weight) || 1));
        }, 0);

        return Math.round((weightedSum / totalWeight) * 100);
      },

      // --- ۳. KPI ACTIONS (Weighted & Multi-Connect) ---
      addKpiToGoal: (goalId, kpiData) => set((state) => {
        const newKpiId = Date.now();
        const newKpi = { 
          id: newKpiId, 
          current: 0, 
          target: 100, 
          weight: 1, 
          unit: "", 
          ...kpiData 
        };
        
        // Add new KPI to state
        const updatedKpis = [...state.kpis, newKpi];
        const updatedGoals = state.goals.map(goal => {
          if (goal.id === goalId) {
            const newLinkedIds = [...(goal.linkedKpiIds || []), newKpiId];
            
            const myKpis = updatedKpis.filter(k => newLinkedIds.includes(k.id));
            const totalW = myKpis.reduce((acc, k) => acc + (Number(k.weight) || 1), 0);
            const progress = Math.round((myKpis.reduce((acc, k) => acc + ((k.current / k.target) * (Number(k.weight) || 1)), 0) / totalW) * 100);
            
            return { ...goal, linkedKpiIds: newLinkedIds, progress };
          }
          return goal;
        });

        return { kpis: updatedKpis, goals: updatedGoals };
      }),

      //update KPI weight and recalculate linked goal progress
      updateKpiWeight: (kpiId, newWeight) => set((state) => {
        const updatedKpis = state.kpis.map(k => k.id === kpiId ? { ...k, weight: Number(newWeight) } : k);
        const updatedGoals = state.goals.map(goal => {
          if (goal.linkedKpiIds?.includes(kpiId)) {
            const myKpis = updatedKpis.filter(k => goal.linkedKpiIds.includes(k.id));
            const totalW = myKpis.reduce((acc, k) => acc + (Number(k.weight) || 1), 0);
            const progress = Math.round((myKpis.reduce((acc, k) => acc + ((k.current / k.target) * (Number(k.weight) || 1)), 0) / totalW) * 100);
            return { ...goal, progress };
          }
          return goal;
        });
        return { kpis: updatedKpis, goals: updatedGoals };
      }),

      //increment KPI current value and recalculate linked goal progress
      incrementKPI: (id) => set((state) => {
        const updatedKpis = state.kpis.map(k => 
          k.id === id ? { ...k, current: Math.min(k.current + 1, k.target) } : k
        );
        const updatedGoals = state.goals.map(goal => {
          if (goal.linkedKpiIds?.includes(id)) {
            const myKpis = updatedKpis.filter(k => goal.linkedKpiIds.includes(k.id));
            const totalW = myKpis.reduce((acc, k) => acc + (Number(k.weight) || 1), 0);
            const progress = Math.round((myKpis.reduce((acc, k) => acc + ((k.current / k.target) * (Number(k.weight) || 1)), 0) / totalW) * 100);
            return { ...goal, progress };
          }
          return goal;
        });
        return { kpis: updatedKpis, goals: updatedGoals };
      }),

      //decrement KPI current value and recalculate linked goal progress
      decrementKPI: (id) => set((state) => {
        const updatedKpis = state.kpis.map(k => 
          k.id === id ? { ...k, current: Math.max(k.current - 1, 0) } : k
        );
        const updatedGoals = state.goals.map(goal => {
          if (goal.linkedKpiIds?.includes(id)) {
            const myKpis = updatedKpis.filter(k => goal.linkedKpiIds.includes(k.id));
            const totalW = myKpis.reduce((acc, k) => acc + (Number(k.weight) || 1), 0);
            const progress = Math.round((myKpis.reduce((acc, k) => acc + ((k.current / k.target) * (Number(k.weight) || 1)), 0) / totalW) * 100);
            return { ...goal, progress };
          }
          return goal;
        });
        return { kpis: updatedKpis, goals: updatedGoals };
      }),

      //delete KPI and remove its reference from linked goals
      deleteKPI: (id) => set((state) => ({
        kpis: state.kpis.filter(k => k.id !== id),
        goals: state.goals.map(g => ({
          ...g,
          linkedKpiIds: g.linkedKpiIds?.filter(kId => kId !== id) || []
        }))
      })),

      //add sub-task to a goal and recalculate progress if no linked KPIs
      addSubTask: (goalId, title) => set((state) => ({
        goals: state.goals.map((g) => g.id === goalId ? {
          ...g,
          subTasks: [...(g.subTasks || []), { id: Date.now(), title, completed: false }]
        } : g)
      })),

      toggleSubTask: (goalId, subId) => set((state) => ({
        goals: state.goals.map((goal) => {
          if (goal.id === goalId) {
            const updatedSubTasks = goal.subTasks.map(st => 
              st.id === subId ? { ...st, completed: !st.completed } : st
            );
            
            //if goal has no linked KPIs, calculate progress based on sub-tasks
            let progress = goal.progress;
            if (!goal.linkedKpiIds || goal.linkedKpiIds.length === 0) {
              const completed = updatedSubTasks.filter(s => s.completed).length;
              progress = updatedSubTasks.length > 0 ? Math.round((completed / updatedSubTasks.length) * 100) : 0;
            }

            return { ...goal, subTasks: updatedSubTasks, progress };
          }
          return goal;
        })
      })),

      // TASK ACTIONS (Linked to Goals)
      addTask: (taskData) => set((state) => {
  const newTask = {
    id: Date.now(),
    completed: false,
    date: new Date().toISOString(),
    goalId: taskData.goalId || null, // link to goal if provided
    ...taskData
  };
  return { tasks: [...state.tasks, newTask] };
}),

toggleTask: (id) => set((state) => {
  const newTasks = state.tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  
  const targetTask = state.tasks.find(t => t.id === id);
  const newLog = [...state.activityLog];
  
  if (!targetTask.completed) {
    newLog.push({ id: Date.now(), type: 'TASK_DONE', title: targetTask.title, date: new Date().toISOString() }); //log when task is marked done
  }

  // if task is linked to a goal, recalculate that goal's progress
  let updatedGoals = state.goals;
  if (targetTask.goalId) {
    updatedGoals = state.goals.map(goal => {
      if (goal.id === targetTask.goalId) {
        const goalTasks = newTasks.filter(t => t.goalId === goal.id);
        const completed = goalTasks.filter(t => t.completed).length;
        const progress = goalTasks.length > 0 ? Math.round((completed / goalTasks.length) * 100) : 0;
        return { ...goal, progress };
      }
      return goal;
    });
  }

  return { 
    tasks: newTasks, 
    activityLog: newLog,
    goals: updatedGoals 
  };
}),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id)
      })),

      //focus sessions
      addFocusSession: (minutes) => set((state) => ({
        focusSessions: [...state.focusSessions, {
          id: Date.now(),
          duration: minutes,
          date: new Date().toISOString() //log the date of the focus session
        }]
      })),

      calculateEfficiency: () => {
        const { goals, kpis, tasks } = get();
        const goalScore = goals.length > 0 ? goals.reduce((acc, g) => acc + (g.progress || 0), 0) / goals.length : 0;
        const kpiScore = kpis.length > 0 ? kpis.reduce((acc, k) => acc + (Math.min(k.current / k.target, 1) * 100), 0) / kpis.length : 0;
        const taskScore = tasks.length > 0 ? (tasks.filter(t => t.completed).length / tasks.length) * 100 : 0;
        return Math.round((goalScore * 0.5) + (kpiScore * 0.3) + (taskScore * 0.2));
      }
    }),
    {
      name: "strategic-os-v1.2", // unique name for localStorage key
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default useGoalStore;