import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovBajajallianz implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Bajajallianz',
                name: 'N8nDevApisetuGovBajajallianz',
                icon: { light: 'file:./apisetu-gov-bajajallianz.svg', dark: 'file:./apisetu-gov-bajajallianz.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'BAGIC issues health, car, two-wheeler, and property insurance policies for citizen access.',
                defaults: { name: 'Apisetu Gov Bajajallianz' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovBajajallianzApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
