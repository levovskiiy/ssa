import { nanoid } from 'nanoid'

export interface AccountEntity {
  id: string
  login: string
  password: string | null
  type: AccountType
  marks: AccountMarks[]
}

export interface AccountModel {
  id: string
  login: string
  password: string | null
  type: AccountType
  marks: AccountMarks[]
}

export interface AccountMarks {
  text: string
}

export enum AccountType {
  Ldap = 'ldap',
  Local = 'local',
}

export function createAccountModel(values?: Partial<AccountModel>): AccountModel {
  return {
    id: values?.id ?? nanoid(),
    login: values?.login ?? '',
    password: values?.password ?? null,
    type: values?.type ?? AccountType.Local,
    marks: values?.marks ?? [],
  }
}

export function mapMarksToString(value: AccountMarks[]): string {
  return value.map((v) => v.text).join(';')
}

export function mapMarksToList(value: string): AccountMarks[] {
  return value.split(';').map((part) => ({ text: part }))
}
