import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovBajajallianzApi implements ICredentialType {
        name = 'N8nDevApisetuGovBajajallianzApi';

        displayName = 'Apisetu Gov Bajajallianz API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovBajajallianz/apisetu-gov-bajajallianz.svg', dark: 'file:../nodes/ApisetuGovBajajallianz/apisetu-gov-bajajallianz.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/bajajallianz/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/bajajallianz/v3',
                        description: 'The base URL of your Apisetu Gov Bajajallianz API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
