import { Head, Link, useForm } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler, useState, useEffect} from 'react';
import AppLayout from '@/layouts/app-layout';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Inertia } from '@inertiajs/inertia';
import Dropzone from '@/components/ui/dropZone';
import Modal from '@/components/modal';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Classes',
        href: '/admin/class',
    },
    {
        title: 'Add Multiple Classes',
        href: '/admin/class/create',
    },
];

export default function CreateMultiple({
    success,
    error,
    uid,
    error_file_path,
}:{
    success?:any
    error?:any
    uid?:any
    error_file_path?:any
}){
    const { data, setData, errors, processing, post } =
    useForm<Required<{
        csv_file: File | null;
    }>>({
        csv_file: null,
    });
    const [showConfirm, setShowConfirm] = useState(false);

    useEffect(() => {
        if (error_file_path) {
            setShowConfirm(true);
        }
    }, [error_file_path]);

    const handleFile = (file: File) => {
        setData('csv_file', file);
    };

    const submit: FormEventHandler = (e) => {
    e.preventDefault();

    const formData = new FormData();
    if (data.csv_file) {
        formData.append('file', data.csv_file);
    }

    post(route('admin.class.store-multiple'))
    };

    const renderLogModal = () => {
        console.log(error_file_path)
        return (
            <Modal
                isOpen={showConfirm}
                onClose={() => setShowConfirm(false)}
                title="Classes Import Logs"
                description={
                    <span>
                    <a
                        href={error_file_path}
                        download
                        className="text-blue-600 underline"
                    >
                        Click here
                    </a>{' '}
                    to download class import error logs.
                    <br/>
                    <br/>
                    {success}
                    </span>
                }
                type="success"
                actions={
                    <>
                    <button
                        onClick={() => setShowConfirm(false)}
                        className="bg-gray-200 px-4 py-2 rounded"
                    >
                        Close
                    </button>
                    </>
                }
            />
        )
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
                    <Head title={'Add Multiple Classes'} />
                    {error_file_path && (renderLogModal())}
                    <div className="relative bg-white border-4 border-box rounded-3xl overflow-hidden p-6 mb-6 flex items-center justify-between gap-4">
                        <h2 className="text-2xl font-semibold text-gray-800">{'Add Multiple Classes'}</h2>
                         <Button variant="secondary" asChild>
                            <a href="/sample_files/classroom_sample.csv">Download Sample CSV File</a>
                        </Button>
                    </div>

                    <div className="relative bg-white border-4 border-box  rounded-3xl overflow-hidden">
                        <div className="flex flex-col p-6">
                            <form onSubmit={submit} className="space-y-6">
                                <div className="border border-[#E0E0EB] bg-[#F9F9FB] p-6 rounded-3xl space-y-6">
                                    <div>
                                        <p className="text-base text-[#767D89] font-medium mb-2">Upload CSV file here</p>
                                        <Dropzone
                                            onFileAccepted={handleFile}

                                        />
                                        <InputError message={errors.csv_file} />
                                    </div>

                                    <div className="flex justify-end space-x-4">
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            disabled={processing}
                                            onClick={() => Inertia.visit(route('admin.class.index'))}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={processing}
                                        >
                                            Upload File
                                        </Button>

                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

        </AppLayout>
    )
}
