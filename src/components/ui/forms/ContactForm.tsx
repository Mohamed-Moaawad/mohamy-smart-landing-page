'use client';
import React from 'react';
import { Form, Input, Button, Textarea } from "@heroui/react";

const ContactForm = () => {
    const [action, setAction] = React.useState<string | null>(null);

    const handleSubmit = (e: { preventDefault: () => void; currentTarget: HTMLFormElement | undefined; }) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));

        setAction(`submit ${JSON.stringify(data)}`);
    };

    return (
        <Form
            className="w-full md:w-9/12 flex flex-col gap-8 mt-10"
            onReset={() => setAction("reset")}
            onSubmit={handleSubmit}
        >
            <Input type="text" placeholder='البريد الإلكتروني' />

            <Input type="email" placeholder='الاسم بالكامل' />

            <Textarea className="w-full" placeholder=" الرسالة" />

            <Button className='w-full' type="submit">
                أرسل الآن
            </Button>
            {action && (
                <div className="text-small text-default-500">
                    Action: <code>{action}</code>
                </div>
            )}
        </Form>
    );
};

export default ContactForm;