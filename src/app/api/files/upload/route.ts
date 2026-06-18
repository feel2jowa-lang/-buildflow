import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const taskId = formData.get('taskId') as string | null
    const projectId = formData.get('projectId') as string | null

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // 파일을 Supabase Storage에 업로드
    const fileName = `${Date.now()}-${file.name}`
    const folder = taskId ? `tasks/${taskId}` : projectId ? `projects/${projectId}` : 'uploads'

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('buildflow-files')
      .upload(`${folder}/${fileName}`, file)

    if (uploadError) throw uploadError

    // 파일 메타데이터를 DB에 저장
    const { data: authData } = await supabase.auth.getUser()

    const { error: dbError } = await supabase
      .from('file_uploads')
      .insert([
        {
          task_id: taskId || null,
          project_id: projectId || null,
          file_name: file.name,
          file_type: file.type.startsWith('image/')
            ? 'image'
            : file.type.startsWith('video/')
              ? 'document'
              : 'document',
          file_size: file.size,
          file_path: uploadData.path,
          uploaded_by: authData.user?.id,
        },
      ])

    if (dbError) throw dbError

    const fileUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/buildflow-files/${uploadData.path}`

    return NextResponse.json({ success: true, path: uploadData.path, url: fileUrl })
  } catch (error: any) {
    console.error('File upload error:', error)
    return NextResponse.json(
      { error: error.message || 'File upload failed' },
      { status: 500 }
    )
  }
}
