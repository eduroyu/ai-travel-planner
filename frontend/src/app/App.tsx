import { useAuth } from '../features/auth/application/useAuth';
import { AuthCard } from '../features/auth/presentation/AuthCard';
import { useDashboardTrips } from '../features/dashboard/application/useDashboardTrips';
import { DashboardPage } from '../features/dashboard/presentation/DashboardPage';

function App() {
  const { state, actions } = useAuth();
  const { trips, view, isLoading, isCreating, error, form, actions: dashboardActions } = useDashboardTrips(
    state.user,
    state.token
  );

  if (!state.user) {
    return (
      <AuthCard
        mode={state.mode}
        name={state.name}
        email={state.email}
        password={state.password}
        message={state.message}
        error={state.error}
        isLoading={state.isLoading}
        onModeChange={actions.setMode}
        onFieldChange={actions.setField}
        onSubmit={actions.submit}
      />
    );
  }

  return (
    <DashboardPage
      user={state.user}
      view={view}
      trips={trips}
      isLoadingTrips={isLoading}
      isCreatingTrip={isCreating}
      isLoggingOut={state.isLoading}
      tripsError={error}
      form={form}
      onShowTrips={dashboardActions.showTrips}
      onShowCreate={dashboardActions.showCreate}
      onTripFieldChange={dashboardActions.setField}
      onCreateTrip={dashboardActions.createTrip}
      onLogout={actions.logout}
    />
  );
}

export default App;
