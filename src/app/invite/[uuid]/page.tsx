import { supabase } from '@/lib/supabase';
import InviteFlow from '@/components/invite/InviteFlow';
import NotFound from '@/components/invite/NotFound';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ uuid: string }>;
}

export default async function InvitePage({ params }: PageProps) {
  const { uuid } = await params;

  const { data: invitation, error } = await supabase
    .from('invitations')
    .select('*')
    .eq('id', uuid)
    .single();

  if (error || !invitation) {
    return <NotFound />;
  }

  return (
    <div className="flex-1 flex items-center justify-center min-h-screen p-4">
      <InviteFlow invitation={invitation} />
    </div>
  );
}
